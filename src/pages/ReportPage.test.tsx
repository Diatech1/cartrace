import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ReportPage } from './ReportPage';

function renderReport(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/rapport/:vin" element={<ReportPage />} />
        <Route path="/" element={<div>Page d'accueil</div>} />
      </Routes>
    </MemoryRouter>,
  );
}

function livePayload() {
  return {
    ok: true,
    status: 200,
    json: async () => ({
      Results: [
        {
          Make: 'HONDA',
          Model: 'Accord',
          ModelYear: '2003',
          Trim: 'EX-V6',
          BodyClass: 'Coupe',
          EngineCylinders: '6',
          DisplacementL: '2.998832712',
          EngineHP: '240',
          FuelTypePrimary: 'Gasoline',
          TransmissionStyle: 'Automatic',
          PlantCountry: 'UNITED STATES (USA)',
          AirBagLocFront: '1st Row (Driver and Passenger)',
          SeatBeltsAll: 'Manual',
          ErrorCode: '0',
        },
      ],
    }),
  } as unknown as Response;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('ReportPage', () => {
  it('renders the offline demo report without calling the network', () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    renderReport('/rapport/1hgcm82633a004352?demo=1');

    expect(screen.getByRole('heading', { level: 1, name: '2003 Honda Accord' })).toBeInTheDocument();
    expect(screen.getByText('Rapport de démonstration · hors ligne')).toBeInTheDocument();
    expect(screen.getByText('Contrôles CarTrace')).toBeInTheDocument();
    expect(screen.getAllByText('Démo').length).toBeGreaterThan(0);
    expect(screen.getByText('Honda')).toBeInTheDocument();
    expect(screen.getByText(/1re rangée — conducteur et passager/)).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('rejects an invalid VIN from the URL', () => {
    renderReport('/rapport/ABC');
    expect(screen.getByRole('heading', { name: 'Ce VIN est invalide' })).toBeInTheDocument();
    expect(screen.getByText(/exactement 17 caractères/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Saisir un autre VIN/i })).toHaveAttribute('href', '/#verifier');
  });

  it('loads and displays a live decoded report', async () => {
    const fetchMock = vi.fn().mockResolvedValue(livePayload());
    vi.stubGlobal('fetch', fetchMock);

    renderReport('/rapport/1hgcm82633a004352');

    expect(screen.getByRole('status')).toHaveTextContent('Décodage du VIN');
    expect(await screen.findByRole('heading', { level: 1, name: '2003 Honda Accord' })).toBeInTheDocument();
    expect(screen.getByText('Décodage constructeur · NHTSA vPIC')).toBeInTheDocument();
    expect(fetchMock.mock.calls[0][0]).toContain('/DecodeVinValues/1HGCM82633A004352');
    await waitFor(() => expect(document.title).toContain('2003 Honda Accord'));
  });

  it('shows the error state with retry and demo fallbacks when the API fails', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn().mockRejectedValueOnce(new TypeError('Failed to fetch')).mockResolvedValue(livePayload());
    vi.stubGlobal('fetch', fetchMock);

    renderReport('/rapport/1hgcm82633a004352');

    expect(await screen.findByRole('heading', { name: 'Décodage impossible' })).toBeInTheDocument();
    expect(screen.getByText(/Impossible de joindre le service de décodage/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /2003 Honda Accord/ })).toHaveAttribute(
      'href',
      '/rapport/1HGCM82633A004352?demo=1',
    );
    expect(screen.getByRole('link', { name: /2018 Toyota Corolla/ })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Réessayer/i }));
    expect(await screen.findByRole('heading', { level: 1, name: '2003 Honda Accord' })).toBeInTheDocument();
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
  });
});
