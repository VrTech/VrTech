"use client";

// /v2, the Order automation story, as three scroll steps. The picture is the number itself:
// a hundred parcels in a grid, and the lit ones are the orders a person has to handle.
//   By hand     36 of the 100 are lit. a cursor visits them one at a time and labels each
//   Automated   a line sweeps the grid and the labels land on their own. only 4 stay lit
//   Exceptions  the 4 lift out to a shelf for a person. what is left is 96 of 100
import { smooth, words } from "./workStories";

type P = [number, number];
type V = [number, number, number];
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const BLUE = "59 130 246";
const rnd = (n: number) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};
const G = 10;
const CELL = 36;
const HW = 13;
const TALL = 18;
const BY_HAND = 36; // of every 100, before
const HELD = 4; // of every 100, now
const BEAT = 0.8; // seconds the cursor spends on one parcel
const SWEEP = 5.5; // seconds for one pass of the automation, with its pause

// the same parcels are picked every load. order: place in the by-hand queue, or -1
const picked = Array.from({ length: G * G }, (_, i) => i).sort((m, n) => rnd(m + 7) - rnd(n + 7));
const PARCELS = Array.from({ length: G * G }, (_, i) => {
  const order = picked.indexOf(i) < BY_HAND ? picked.indexOf(i) : -1;
  return { x: ((i % G) - (G - 1) / 2) * CELL, y: (Math.floor(i / G) - (G - 1) / 2) * CELL, order, held: order >= 0 && order < HELD };
});
const QUEUE = PARCELS.filter((q) => q.order >= 0).sort((m, n) => m.order - n.order);
const EDGE = (G * CELL) / 2;

// step 3: the 96 that are done pack into one container, LONG x DEEP x 2 layers, no gaps, in grid order
const LONG = 12;
const DEEP = 4;
const PITCH = 2 * HW + 2;
const BOX_X = 0;
const SLOT = new Map<number, V>();
PARCELS.filter((q) => !q.held).forEach((q, j) => {
  const r = j % (LONG * DEEP);
  SLOT.set(PARCELS.indexOf(q), [BOX_X + ((r % LONG) - (LONG - 1) / 2) * PITCH, (Math.floor(r / LONG) - (DEEP - 1) / 2) * PITCH, Math.floor(j / (LONG * DEEP)) * TALL]);
});

export const orderStory = (ctx: CanvasRenderingContext2D, w: number, h: number, p: number, t: number) => {
  const a = smooth(0, 1, clamp((p - 0.22) / 0.2)); // by hand -> automated
  const b = clamp((p - 0.56) / 0.2); // automated -> exceptions
  // on a phone the number sits above the grid, so the grid leaves room for it and moves down
  const narrow = w < 560;
  const S = narrow ? Math.min(w / 690, (h - 84) / 400) : Math.min(w / 690, h / 480);
  const o: P = [w / 2, narrow ? Math.max(h / 2 + 18 * S, 62 + 198 * S) : h / 2 + 18 * S];
  const iso = (x: number, y: number, z: number): P => [o[0] + (x - y) * 0.866 * S, o[1] + (x + y) * 0.5 * S - z * S];
  const path = (pts: P[]) => {
    ctx.beginPath();
    pts.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])));
    ctx.closePath();
  };

  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.textBaseline = "middle";
  ctx.setLineDash([]);

  // ---- step 1 clock: the cursor works through the queue, then everything it did comes back ----
  const beats = t / BEAT;
  const turn = Math.floor(beats) % (BY_HAND + 5);
  const ph = beats - Math.floor(beats);
  const again = turn >= BY_HAND ? smooth(BY_HAND + 3, BY_HAND + 5, turn + ph) : 0;
  // ---- step 2 clock: one sweep, a pause, then the grid relights ----
  const cyc = (t % SWEEP) / SWEEP;
  const settled = smooth(0, 0.3, b); // from step 3 on the sweep has finished for good
  const front = lerp(-2 * EDGE - 30, 2 * EDGE + 60, Math.max(clamp(cyc / 0.5), settled));
  const relight = smooth(0.86, 1, cyc) * (1 - settled);

  const faces: { pts: V[]; lit: number; a: number; depth: number }[] = [];
  const labels: { at: V; k: number }[] = [];
  const out = smooth(0.25, 0.95, b);
  let lit100 = 0;

  PARCELS.forEach((q, i) => {
    // how done this parcel is, in each of the two worlds: 0 waiting for a person, 1 labelled
    const byHand = q.order < 0 ? 1 : (q.order < turn ? 1 : q.order === turn ? smooth(0.6, 0.9, ph) : 0) * (1 - again);
    const auto = q.order < 0 ? 1 : q.held ? 0 : smooth(0, 44, front - (q.x + q.y)) * (1 - relight);
    const done = lerp(byHand, auto, a);
    if (lerp(q.order < 0 ? 1 : 0, auto, a) < 0.5) lit100++;

    // the four the system will not guess at leave the grid for the shelf
    const m = q.held ? smooth(q.order * 0.12, 0.64 + q.order * 0.12, out) : 0;
    // the rest, once the four are out, slide into their container slot, bottom layer first
    const slot = SLOT.get(i);
    const s0 = slot ? 0.3 + (slot[2] ? 0.18 : 0) + ((i % G) + Math.floor(i / G)) * 0.006 : 0;
    const k = slot ? smooth(s0, s0 + 0.22, b) : 0;
    const at: V = slot
      ? [lerp(q.x, slot[0], k), lerp(q.y, slot[1], k), lerp(0, slot[2], k) + 24 * Math.sin(Math.PI * k)]
      : [lerp(q.x, EDGE + 74, m), lerp(q.y, (q.order - 1.5) * CELL, m), 34 * Math.sin(Math.PI * m)];
    const lit = 1 - done;
    const [x, y, z] = at;
    const top: V[] = [[x - HW, y - HW, z + TALL], [x + HW, y - HW, z + TALL], [x + HW, y + HW, z + TALL], [x - HW, y + HW, z + TALL]];
    const depth = x + y + z * 0.6;
    faces.push({ pts: top, lit, a: 1, depth });
    faces.push({ pts: [[x + HW, y - HW, z], [x + HW, y + HW, z], top[2], top[1]], lit: lit * 0.55, a: 1, depth });
    faces.push({ pts: [[x - HW, y + HW, z], [x + HW, y + HW, z], top[2], top[3]], lit: lit * 0.3, a: 1, depth });
    // a lid under another box is hidden, so its label fades as the top layer lands on it
    const covered = slot && !slot[2] ? smooth(0.48, 0.75, b) : 0;
    if (done > 0.02 && covered < 0.98) labels.push({ at: [x, y, z + TALL + (1 - done) * 22], k: done * (1 - covered) });

    // the empty place it left behind, until the container closes the gaps
    const gap = m * (1 - smooth(0.3, 0.5, b));
    if (gap > 0.02) {
      ctx.setLineDash([3, 4]);
      ctx.strokeStyle = `rgb(245 245 245 / ${gap * 0.55})`;
      ctx.lineWidth = 1;
      path([iso(q.x - HW, q.y - HW, 0), iso(q.x + HW, q.y - HW, 0), iso(q.x + HW, q.y + HW, 0), iso(q.x - HW, q.y + HW, 0)]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  });

  // ---- the shelf for a person ----
  const shelf = smooth(0, 0.4, b);
  if (shelf > 0.01) {
    ctx.strokeStyle = `rgb(245 245 245 / ${shelf * 0.5})`;
    ctx.lineWidth = 1;
    path([iso(EDGE + 50, -2.2 * CELL, 0), iso(EDGE + 98, -2.2 * CELL, 0), iso(EDGE + 98, 2.2 * CELL, 0), iso(EDGE + 50, 2.2 * CELL, 0)]);
    ctx.stroke();
  }

  // ---- the parcels, far to near ----
  faces.sort((m, n) => m.depth - n.depth);
  faces.forEach((f) => {
    path(f.pts.map((q) => iso(q[0], q[1], q[2])));
    ctx.fillStyle = "rgb(17 17 17)";
    ctx.fill();
    if (f.lit > 0.01) {
      ctx.fillStyle = `rgb(245 245 245 / ${f.lit * 0.34})`;
      ctx.fill();
    }
    ctx.strokeStyle = `rgb(245 245 245 / ${lerp(0.34, 0.95, Math.min(1, f.lit * 2))})`;
    ctx.lineWidth = 1.1;
    ctx.stroke();
  });

  // ---- the container around the 96, drawn as a wire frame once they have landed ----
  const shut = smooth(0.7, 0.95, b);
  if (shut > 0.01) {
    const x0 = BOX_X - (LONG / 2) * PITCH - 3, x1 = BOX_X + (LONG / 2) * PITCH + 3;
    const y0 = -(DEEP / 2) * PITCH - 3, y1 = (DEEP / 2) * PITCH + 3, z1 = 2 * TALL + 4;
    const ring = (z: number) => path([iso(x0, y0, z), iso(x1, y0, z), iso(x1, y1, z), iso(x0, y1, z)]);
    ctx.strokeStyle = `rgb(245 245 245 / ${shut * 0.45})`;
    ctx.lineWidth = 1;
    ring(0);
    ctx.stroke();
    ring(z1);
    ctx.stroke();
    ctx.beginPath();
    ([[x0, y0], [x1, y0], [x1, y1], [x0, y1]] as P[]).forEach(([x, y]) => {
      const [a0, a1] = [iso(x, y, 0), iso(x, y, z1)];
      ctx.moveTo(a0[0], a0[1]);
      ctx.lineTo(a1[0], a1[1]);
    });
    ctx.stroke();
  }

  // ---- the labels: a slip with a blue tick, coming down onto the lid ----
  labels.forEach(({ at, k }) => {
    const q = (dx: number, dy: number) => iso(at[0] + dx, at[1] + dy, at[2]);
    path([q(-8, -6), q(8, -6), q(8, 6), q(-8, 6)]);
    ctx.fillStyle = `rgb(26 26 26 / ${k})`;
    ctx.fill();
    ctx.strokeStyle = `rgb(245 245 245 / ${k * 0.3})`;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.strokeStyle = `rgb(${BLUE} / ${k})`;
    ctx.lineWidth = 1.5;
    const c = q(0, 0);
    ctx.beginPath();
    ctx.moveTo(c[0] - 4 * S, c[1]);
    ctx.lineTo(c[0] - 1 * S, c[1] + 2.6 * S);
    ctx.lineTo(c[0] + 4.4 * S, c[1] - 2.8 * S);
    ctx.stroke();
  });

  // ---- step 2: the sweep line. x + y is constant along it, so it is level on screen ----
  const line = a * (1 - settled) * (cyc < 0.5 ? 1 : 0) * smooth(-2 * EDGE - 30, -2 * EDGE, front);
  if (line > 0.01 && Math.abs(front) < 2 * EDGE) {
    const half = (2 * EDGE - Math.abs(front)) * 0.866 * S + 14 * S;
    const y = o[1] + front * 0.5 * S;
    ctx.strokeStyle = `rgb(${BLUE} / ${line * 0.9})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(o[0] - half, y);
    ctx.lineTo(o[0] + half, y);
    ctx.stroke();
  }

  // ---- step 1: the cursor, hopping from one waiting parcel to the next ----
  const hand = 1 - smooth(0, 0.6, a);
  if (hand > 0.01) {
    const to = QUEUE[Math.min(turn, BY_HAND - 1)];
    const from = QUEUE[Math.max(0, Math.min(turn, BY_HAND - 1) - 1)];
    const k = turn >= BY_HAND ? 1 : smooth(0, 0.5, ph);
    const [cx, cy] = iso(lerp(from.x, to.x, k), lerp(from.y, to.y, k), TALL + 4 + 26 * Math.sin(Math.PI * k));
    const click = turn < BY_HAND ? smooth(0.5, 0.6, ph) * (1 - smooth(0.6, 0.95, ph)) : 0;
    if (click > 0.01) {
      ctx.strokeStyle = `rgb(245 245 245 / ${click * hand * 0.8})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, 6 + 12 * smooth(0.5, 0.95, ph), 0, Math.PI * 2);
      ctx.stroke();
    }
    // a grab hand: open while it travels, closed into a fist on the pick
    const grip = turn < BY_HAND ? smooth(0.45, 0.55, ph) * (1 - smooth(0.85, 0.95, ph)) : 0;
    const u = 1.4;
    const hx = cx - 8 * u;
    const hy = cy - 11 * u;
    const reach = lerp(8, 3, grip); // how far the fingers stand up from the palm
    const parts: [number, number, number, number, number][] = [
      [1, 6, 15, 11, 4.5], // palm
      ...[0, 1, 2, 3].map((f) => [1.4 + f * 3.6, 7 - reach - (f === 1 || f === 2 ? 1.2 : 0), 3.2, reach + 3, 1.6] as [number, number, number, number, number]),
      [-2.6 + grip * 2.4, 9.5, 4, 3.2, 1.6], // thumb
    ];
    const shape = () => {
      ctx.beginPath();
      parts.forEach(([x, y, pw, ph2, r]) => ctx.roundRect(hx + x * u, hy + y * u, pw * u, ph2 * u, r * u));
    };
    shape();
    ctx.strokeStyle = `rgb(17 17 17 / ${hand})`;
    ctx.lineWidth = 2.4;
    ctx.stroke();
    shape();
    ctx.fillStyle = `rgb(250 250 250 / ${hand})`;
    ctx.fill();
    ctx.strokeStyle = `rgb(17 17 17 / ${hand * 0.55})`;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    [1, 2, 3].forEach((f) => {
      ctx.moveTo(hx + (1.4 + f * 3.6 - 0.2) * u, hy + (7 - reach + 1.5) * u);
      ctx.lineTo(hx + (1.4 + f * 3.6 - 0.2) * u, hy + 8.6 * u);
    });
    ctx.stroke();
  }

  // ---- the number, live: how many of the hundred need a person right now ----
  // on a narrow screen the grid is small but the type is not, so the number moves above the grid's top corner
  const nx = narrow ? w * 0.1 : o[0] - 312 * S;
  const ny = narrow ? o[1] - 198 * S - 34 : o[1] - 176 * S;
  ctx.textAlign = "left";
  ctx.font = `500 ${Math.round(46 * Math.max(0.8, S))}px ui-sans-serif, system-ui, sans-serif`;
  ctx.fillStyle = "rgb(245 245 245)";
  const count = String(lit100);
  ctx.fillText(count, nx, ny);
  const wide = ctx.measureText(count).width;
  ctx.font = "13px ui-sans-serif, system-ui, sans-serif";
  ctx.fillStyle = "rgb(163 163 163)";
  ctx.fillText("of every 100 orders", nx + wide + 10, ny - 8);
  ctx.fillText("need a person", nx + wide + 10, ny + 10);

  const [sx, sy] = iso(EDGE + 98, 2.2 * CELL, 0);
  words(ctx, "Held for a person, not guessed", sx, sy + 22, "center", smooth(0.8, 1, b));
};
