import { describe, expect, it } from 'vitest';
import { ASSESSMENT_SCORES, buildDemoAssessment, hashVin, scoreTone } from './checks';

describe('hashVin', () => {
  it('is deterministic and differs between inputs', () => {
    expect(hashVin('1HGCM82633A004352')).toBe(hashVin('1HGCM82633A004352'));
    expect(hashVin('1HGCM82633A004352')).not.toBe(hashVin('2T1BURHE0JC123456'));
    expect(hashVin('')).toBe(0x811c9dc5);
  });
});

describe('buildDemoAssessment', () => {
  it('is deterministic per VIN and stays within known scores', () => {
    const first = buildDemoAssessment('1HGCM82633A004352');
    const second = buildDemoAssessment('1HGCM82633A004352');
    expect(first).toEqual(second);
    expect(ASSESSMENT_SCORES).toContain(first.score);
    expect(first.checks).toHaveLength(6);
  });

  it('returns fresh copies so callers cannot mutate the profile', () => {
    const first = buildDemoAssessment('1HGCM82633A004352');
    const label = first.checks[0].label;
    first.checks[0].label = 'modifié';
    first.checks[0].detail = 'modifié';
    const again = buildDemoAssessment('1HGCM82633A004352');
    expect(again.checks[0].label).toBe(label);
  });
});

describe('scoreTone', () => {
  it('maps scores to ok, warn and danger', () => {
    expect(scoreTone(88)).toBe('ok');
    expect(scoreTone(80)).toBe('ok');
    expect(scoreTone(79)).toBe('warn');
    expect(scoreTone(65)).toBe('warn');
    expect(scoreTone(64)).toBe('danger');
  });
});
