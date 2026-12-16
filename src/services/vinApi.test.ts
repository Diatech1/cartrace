import { afterEach, describe, expect, it, vi } from 'vitest';
import { buildVpicUrl, decodeVin, DEFAULT_TIMEOUT_MS, VinApiError, VPIC_BASE_URL } from './vinApi';

const VIN = '1HGCM82633A004352';

function jsonResponse(body: unknown, ok = true, status = 200): Response {
  return {
    ok,
    status,
    json: async () => body,
  } as unknown as Response;
}

const RESULTS_BODY = {
  Results: [
    {
      Make: 'HONDA',
      Model: 'Accord',
      ModelYear: '2003',
      Trim: 'EX-V6',
      ErrorCode: '0',
    },
  ],
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe('buildVpicUrl', () => {
  it('normalizes the VIN and encodes it', () => {
    expect(buildVpicUrl(' 1hgcm8-2633a004352 ')).toBe(`${VPIC_BASE_URL}/1HGCM82633A004352?format=json`);
  });
});

describe('decodeVin', () => {
  it('decodes a VIN through the vPIC API', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(jsonResponse(RESULTS_BODY));
    const report = await decodeVin(' 1hgcm82633a004352 ', { fetchImpl });

    expect(fetchImpl).toHaveBeenCalledTimes(1);
    expect(fetchImpl.mock.calls[0][0]).toBe(buildVpicUrl(VIN));
    expect(report.vin).toBe(VIN);
    expect(report.make).toBe('HONDA');
    expect(report.model).toBe('Accord');
    expect(report.trim).toBe('EX-V6');
  });

  it('uses the global fetch by default', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(RESULTS_BODY));
    vi.stubGlobal('fetch', fetchMock);
    const report = await decodeVin(VIN);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(report.make).toBe('HONDA');
  });

  it('maps HTTP errors', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(jsonResponse({}, false, 503));
    await expect(decodeVin(VIN, { fetchImpl })).rejects.toMatchObject({
      name: 'VinApiError',
      code: 'http',
    });
  });

  it('maps unreadable JSON to invalid_response', async () => {
    const fetchImpl = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => {
        throw new SyntaxError('bad json');
      },
    } as unknown as Response);
    await expect(decodeVin(VIN, { fetchImpl })).rejects.toMatchObject({ code: 'invalid_response' });
  });

  it('maps an empty Results array to invalid_response', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(jsonResponse({ Results: [] }));
    await expect(decodeVin(VIN, { fetchImpl })).rejects.toMatchObject({ code: 'invalid_response' });
  });

  it('maps an undecodable VIN to not_found', async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValue(jsonResponse({ Results: [{ Make: '', Model: '', ErrorCode: '6,7' }] }));
    await expect(decodeVin(VIN, { fetchImpl })).rejects.toMatchObject({ code: 'not_found' });
  });

  it('maps network rejections to a network error', async () => {
    const fetchImpl = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'));
    await expect(decodeVin(VIN, { fetchImpl })).rejects.toBeInstanceOf(VinApiError);
    await expect(decodeVin(VIN, { fetchImpl })).rejects.toMatchObject({ code: 'network' });
  });

  it('aborts after the timeout', async () => {
    vi.useFakeTimers();
    const fetchImpl = vi.fn((_url: string, init?: RequestInit) => {
      return new Promise<Response>((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => {
          reject(new DOMException('Aborted', 'AbortError'));
        });
      });
    });

    const promise = decodeVin(VIN, { fetchImpl: fetchImpl as unknown as typeof fetch, timeoutMs: 50 });
    const expectation = expect(promise).rejects.toMatchObject({ code: 'timeout' });
    await vi.advanceTimersByTimeAsync(60);
    await expectation;
    expect(DEFAULT_TIMEOUT_MS).toBe(12000);
  });

  it('rethrows the raw abort error when the external signal aborts', async () => {
    const controller = new AbortController();
    controller.abort();
    const fetchImpl = vi.fn((_url: string, init?: RequestInit) => {
      if (init?.signal?.aborted) {
        return Promise.reject(new DOMException('Aborted', 'AbortError'));
      }
      return Promise.resolve(jsonResponse(RESULTS_BODY));
    });

    await expect(
      decodeVin(VIN, { fetchImpl: fetchImpl as unknown as typeof fetch, signal: controller.signal }),
    ).rejects.toMatchObject({ name: 'AbortError' });
  });
});
