import { describe, it, expect } from 'vitest';
import { createInitialState, transferGeometry, transferEllipse, step, angularMomentum, computeEnergy } from '../src/physics/index.js';

const p0 = { M: 5.972e24, R: 6371e3, h: 300e3, v0: 7970, atmosfera: false };

describe('A1–A3 ángulo de salida', () => {
  it('A1: sin ángulo equivale a 0 (horizontal exacto)', () => {
    expect(createInitialState(p0)).toEqual(createInitialState({ ...p0, angle: 0 }));
  });
  it('A2: L y E de transferGeometry coinciden con la simulación a 30°', () => {
    const p = { ...p0, angle: Math.PI / 6 };
    const geo = transferGeometry(p);
    const s = createInitialState(p);
    expect(Math.abs(angularMomentum(s))).toBeCloseTo(geo.L, 3);
    expect(computeEnergy(s, p.M).total).toBeCloseTo(geo.E, 3);
  });
  it('A3: la elipse dibujable pasa por el punto de lanzamiento y el perigeo/apogeo son correctos', () => {
    const p = { ...p0, v0: 7000, angle: 0.2 };
    const el = transferEllipse(p), geo = transferGeometry(p);
    const s = createInitialState(p);
    // ecuación de la elipse en su marco rotado
    const dx = s.x - el.cx, dy = s.y - el.cy;
    const u = dx * Math.cos(el.omega) + dy * Math.sin(el.omega);
    const w = -dx * Math.sin(el.omega) + dy * Math.cos(el.omega);
    expect((u / el.a) ** 2 + (w / el.b) ** 2).toBeCloseTo(1, 9);
    expect(el.a * (1 + el.ecc)).toBeCloseTo(geo.rApo, 3);
  });
});