/**
 * Estado inicial: proyectil en la cima de la torre. Por defecto sale en horizontal;
 * `p.angle` (rad, opcional) es la elevación sobre la horizontal local (+ = hacia arriba).
 * @param {{R:number,h:number,v0:number,angle?:number}} p  R (m), h (m), v0 (m/s)
 * @returns {{x:number,y:number,vx:number,vy:number,t:number}} m, m, m/s, m/s, s
 */
export function createInitialState(p) {
  const r0 = p.R + p.h;
  const a = p.angle ?? 0;
  return { x: 0, y: r0, vx: p.v0 * Math.cos(a), vy: p.v0 * Math.sin(a), t: 0 };
}