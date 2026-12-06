"use client";

// Scroll-told visuals for the /v2 work section. Every work follows the hero's idea
// (structure, network, solid) in its own terms:
//   act 1  the problem: scattered pieces, a few carrying real words
//   act 2  what I built: the pieces become the corners of a wireframe, labelled with what it reads and decides
//   act 3  how I know: the wireframe collapses onto one small part of a real interface card,
//          the card appears, and the reader's scroll runs its number
// Plain 2D canvas plus HTML cards: no library, nothing to download.
import { infraStory } from "./infraStory";
import { orderStory } from "./orderStory";
import { useEffect, useRef } from "react";

// p: how far through the three acts (0 to 1). k: how far the reader has run the ending (0 to 1). t: seconds.
type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number, p: number, t: number, k: number) => void;
type V3 = [number, number, number];

// getP says how far through its story the work is, 0 to 1 (the panel works that out from the scroll)
function StoryCanvas({ draw, label, getP, getK }: { draw: Draw; label: string; getP: () => number; getK: () => number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const frame = (now: number) => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (el.width !== w * dpr || el.height !== h * dpr) {
        el.width = w * dpr;
        el.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      draw(ctx, w, h, getP(), still ? 0 : now / 1000, getK());
      raf = requestAnimationFrame(frame);
    };

    // only draw while it is on screen
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(frame);
    });
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [draw, getP, getK]);

  // the sides fade out, so nothing that reaches the edge of the frame is cut off hard
  const fade = "linear-gradient(to right, transparent, #000 9%, #000 91%, transparent)";
  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={label}
      className="block h-full w-full"
      style={{ maskImage: fade, WebkitMaskImage: fade }}
    />
  );
}

// Words drawn inside a visual sit on a frosted pill: what is behind it shows through, blurred,
// under a light dark tint, with rounded ends and no border. Not a solid black label.
export function words(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, align: CanvasTextAlign, alpha: number, tone = "245 245 245") {
  if (alpha <= 0.01) return;
  const tw = ctx.measureText(text).width;
  const wide = tw + 18;
  const tall = 24;
  const dpr = ctx.getTransform().a; // the canvas is drawn at device pixels
  // on a narrow screen a label is pushed back inside the canvas instead of being cut off at its edge
  const room = ctx.canvas.width / dpr - wide - 4;
  const left = Math.max(Math.min(4, room), Math.min(room, (align === "left" ? x : align === "right" ? x - tw : x - tw / 2) - 9));
  const top = y - 12;
  const frost = "filter" in ctx; // older Safari cannot blur inside a canvas; it gets a slightly stronger tint instead
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(left, top, wide, tall, 12);
  ctx.clip();
  if (frost) {
    // redraw what is already under the pill, blurred. the source is padded so the blur has something to pull in
    const pad = 12;
    ctx.globalAlpha = alpha;
    ctx.filter = "blur(5px)";
    ctx.drawImage(ctx.canvas, (left - pad) * dpr, (top - pad) * dpr, (wide + pad * 2) * dpr, (tall + pad * 2) * dpr, left - pad, top - pad, wide + pad * 2, tall + pad * 2);
    ctx.filter = "none";
    ctx.globalAlpha = 1;
  }
  ctx.fillStyle = `rgb(17 17 17 / ${(frost ? 0.42 : 0.72) * alpha})`;
  ctx.fillRect(left, top, wide, tall);
  ctx.restore();
  ctx.textAlign = "left";
  ctx.fillStyle = `rgb(${tone} / ${alpha})`;
  ctx.fillText(text, left + 9, y);
}

export const smooth = (a: number, b: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

// same numbers every load, so the scatter does not jump between visits
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

// ---- the wireframe forms, one per work ----

type Mesh = { corners: V3[]; edges: [number, number][] };

// a 20-sided solid: a dense net, for the agent
const icosahedron: Mesh = (() => {
  const G = (1 + Math.sqrt(5)) / 2;
  const corners = (
    [[-1, G, 0], [1, G, 0], [-1, -G, 0], [1, -G, 0], [0, -1, G], [0, 1, G], [0, -1, -G], [0, 1, -G], [G, 0, -1], [G, 0, 1], [-G, 0, -1], [-G, 0, 1]] as V3[]
  ).map(([x, y, z]) => [x / 1.6, y / 1.6, z / 1.6] as V3);
  const faces = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];
  const seen = new Set<string>();
  const edges: [number, number][] = [];
  for (const f of faces)
    for (let i = 0; i < 3; i++) {
      const a = Math.min(f[i], f[(i + 1) % 3]);
      const b = Math.max(f[i], f[(i + 1) % 3]);
      if (!seen.has(a + "-" + b)) {
        seen.add(a + "-" + b);
        edges.push([a, b]);
      }
    }
  return { corners, edges };
})();

// a box cut into triangles: thin and tall it is a sheet of paper, even it is a parcel
const box = (sx: number, sy: number, sz: number): Mesh => ({
  corners: [
    [-sx, -sy, -sz], [sx, -sy, -sz], [sx, sy, -sz], [-sx, sy, -sz],
    [-sx, -sy, sz], [sx, -sy, sz], [sx, sy, sz], [-sx, sy, sz],
  ],
  edges: [
    [0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7],
    [0, 2], [4, 6], [0, 5], [3, 6], [0, 7], [1, 6],
  ],
});

// three servers, every one tied to the other two, with a shared top and bottom: lose one and it holds
const cluster: Mesh = {
  corners: [[0, 1.25, 0], [1.2, 0, 0.3], [-0.85, 0, 0.9], [-0.35, 0, -1.2], [0, -1.25, 0]],
  edges: [[0, 1], [0, 2], [0, 3], [1, 2], [2, 3], [3, 1], [4, 1], [4, 2], [4, 3]],
};

// ---- one story ----

type Story = {
  mesh: Mesh;
  seed: number;
  asked: string[]; // act 1: words on a few of the pieces
  reads: string[]; // act 2, left: what it takes in
  sends: string[]; // act 2, right: what it decides
  phoneReads: string; // the same, in one line each, for narrow screens
  phoneSends: string;
};

// The card is real HTML laid over the canvas. One small part of it is marked data-land:
// the wireframe's edges land on that part's rounded border, and the pieces merge into the
// dots inside it (its <span> children) or, if it has none, into its middle.
type Seg = [number, number, number, number];
function landing(canvas: HTMLCanvasElement, lines: number): { segs: Seg[]; dots: [number, number][] } | null {
  const el = canvas.parentElement?.querySelector<HTMLElement>("[data-land]");
  if (!el) return null;
  const c = canvas.getBoundingClientRect();
  const r = el.getBoundingClientRect();
  const x0 = r.left - c.left;
  const y0 = r.top - c.top;
  const rad = Math.min(16, r.height / 2);
  const sw = r.width - 2 * rad; // straight part of the top and bottom
  const sh = r.height - 2 * rad;
  const arc = (Math.PI * rad) / 2;
  const per = 2 * (sw + sh) + 4 * arc;
  // a point d pixels along the rounded outline, clockwise from the end of the top-left corner
  const at = (d: number): [number, number] => {
    d = ((d % per) + per) % per;
    const corner = (cx: number, cy: number, from: number, k: number): [number, number] => {
      const a = from + (k / arc) * (Math.PI / 2);
      return [cx + Math.cos(a) * rad, cy + Math.sin(a) * rad];
    };
    if (d < sw) return [x0 + rad + d, y0];
    d -= sw;
    if (d < arc) return corner(x0 + r.width - rad, y0 + rad, -Math.PI / 2, d);
    d -= arc;
    if (d < sh) return [x0 + r.width, y0 + rad + d];
    d -= sh;
    if (d < arc) return corner(x0 + r.width - rad, y0 + r.height - rad, 0, d);
    d -= arc;
    if (d < sw) return [x0 + r.width - rad - d, y0 + r.height];
    d -= sw;
    if (d < arc) return corner(x0 + rad, y0 + r.height - rad, Math.PI / 2, d);
    d -= arc;
    if (d < sh) return [x0, y0 + r.height - rad - d];
    d -= sh;
    return corner(x0 + rad, y0 + rad, Math.PI, d);
  };
  const segs = Array.from({ length: lines }, (_, i) => [...at((per * i) / lines), ...at((per * (i + 1)) / lines)] as Seg);
  const spans = Array.from(el.querySelectorAll("span"));
  const dots = spans.length
    ? spans.map((d) => {
        const q = d.getBoundingClientRect();
        return [q.left - c.left + q.width / 2, q.top - c.top + q.height / 2] as [number, number];
      })
    : [[x0 + r.width / 2, y0 + r.height / 2] as [number, number]];
  return { segs, dots };
}

function makeStory(story: Story): Draw {
  const { mesh } = story;
  const rnd = seeded(story.seed);
  const pieces = Array.from({ length: 140 }, (_, i) => {
    // each piece ends up somewhere along the wireframe; the first few become its corners
    const [a, b] = mesh.edges[Math.floor(rnd() * mesh.edges.length)];
    const k = rnd();
    const on = (n: number) => mesh.corners[a][n] + (mesh.corners[b][n] - mesh.corners[a][n]) * k;
    return {
      sx: rnd() * 5 - 2.5, // where it starts, anywhere in the frame
      sy: rnd() * 3 - 1.5,
      target: (i < mesh.corners.length ? mesh.corners[i] : [on(0), on(1), on(2)]) as V3,
      phase: rnd() * Math.PI * 2,
      order: rnd(), // some get picked up earlier than others
    };
  });
  const cornerCount = mesh.corners.length;

  return (ctx, w, h, p, t) => {
    const s = Math.min(w / 5.4, h / 3.3);
    const cx = w / 2;
    const cy = h / 2;
    const small = w < 520;
    ctx.font = `${small ? 11 : 13}px Arial, Helvetica, sans-serif`;
    ctx.textBaseline = "middle";

    // the form turns slowly, tipped forward a little
    const a = t * 0.25 + p * 1.2;
    const turn = ([x, y, z]: V3): V3 => {
      const x1 = x * Math.cos(a) + z * Math.sin(a);
      const z1 = -x * Math.sin(a) + z * Math.cos(a);
      return [x1, y * Math.cos(0.35) - z1 * Math.sin(0.35), y * Math.sin(0.35) + z1 * Math.cos(0.35)];
    };
    const at = (v: V3) => [cx + v[0] * s, cy - v[1] * s] as [number, number];
    const corners = mesh.corners.map(turn);

    const net = smooth(0.22, 0.5, p); // act 2: the edges draw in
    const act1 = 1 - smooth(0.15, 0.32, p);
    const act2 = smooth(0.3, 0.42, p) * (1 - smooth(0.62, 0.74, p));
    const morph = smooth(0.62, 0.84, p); // act 3: the wireframe collapses onto the card
    const gone = smooth(0.86, 0.96, p); // ...then hands over to the real card
    const to = morph > 0.001 ? landing(ctx.canvas, mesh.edges.length) : null;

    // edges: the network. each one draws from one corner toward the other
    if (net > 0.01 && gone < 0.99) {
      ctx.strokeStyle = `rgb(255 255 255 / ${0.55 * (1 - gone)})`;
      ctx.lineWidth = 1;
      mesh.edges.forEach(([i, j], n) => {
        const k = smooth(n / mesh.edges.length / 2, n / mesh.edges.length / 2 + 0.5, net);
        if (k <= 0) return;
        let [x0, y0] = at(corners[i]);
        let [x1, y1] = at(corners[j]);
        const seg = to?.segs[n];
        if (seg) {
          x0 += (seg[0] - x0) * morph;
          y0 += (seg[1] - y0) * morph;
          x1 += (seg[2] - x1) * morph;
          y1 += (seg[3] - y1) * morph;
        }
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x0 + (x1 - x0) * k, y0 + (y1 - y0) * k);
        ctx.stroke();
      });
    }

    // the pieces: drifting, then travelling onto the wireframe, then merging into the card
    const keep = Math.min(3, to?.dots.length ?? 3);
    pieces.forEach((q, i) => {
      const go = smooth(0.18 + q.order * 0.2, 0.5 + q.order * 0.2, p);
      const drift = (1 - go) * 0.09;
      const tv = turn(q.target);
      const x = q.sx + (tv[0] - q.sx) * go + Math.cos(t * 0.6 + q.phase) * drift;
      const y = q.sy + (tv[1] - q.sy) * go + Math.sin(t * 0.5 + q.phase) * drift;
      let px = cx + x * s;
      let py = cy - y * s;
      const dot = to?.dots[i % to.dots.length];
      if (dot) {
        px += (dot[0] - px) * morph;
        py += (dot[1] - py) * morph;
      }
      // on the way in, all but a few thin out, so it reads as the card's own dots and not a clump
      const thin = i < keep ? 1 : 1 - smooth(0.25, 0.9, morph);
      const base = i < cornerCount ? 2.6 : 1.8;
      ctx.fillStyle = `rgb(255 255 255 / ${(0.35 + 0.5 * go) * (1 - gone) * thin})`;
      ctx.beginPath();
      ctx.arc(px, py, base + (3 - base) * morph, 0, Math.PI * 2);
      ctx.fill();
      // act 1 words: a few of the pieces say what the problem was
      if (i < story.asked.length && act1 > 0.01 && !small) {
        words(ctx, story.asked[i], px + 12, py, "left", act1);
      }
    });
    if (small && act1 > 0.01) {
      words(ctx, story.asked.slice(0, 2).join("   "), cx, h - 14, "center", act1);
    }

    // act 2 words: what it reads (left) and what it decides (right).
    // on a phone there is no room beside the form, so the same words sit above and below it
    if (act2 > 0.01 && small) {
      words(ctx, story.phoneReads, cx, 14, "center", act2);
      words(ctx, story.phoneSends, cx, h - 14, "center", act2);
    }
    if (act2 > 0.01 && !small) {
      const label = (text: string, row: number, rows: number, left: boolean) => {
        const y = cy + (row - (rows - 1) / 2) * 44;
        const x = left ? 52 : w - 52; // inside the faded sides
        const tw = ctx.measureText(text).width;
        // a thin lead from the words to the form
        ctx.strokeStyle = `rgb(255 255 255 / ${0.3 * act2})`;
        ctx.beginPath();
        ctx.moveTo(left ? x + tw + 12 : x - tw - 12, y);
        ctx.lineTo(cx + (left ? -1 : 1) * s * 1.05, cy + (y - cy) * 0.45);
        ctx.stroke();
        words(ctx, text, x, y, left ? "left" : "right", act2);
      };
      story.reads.forEach((r, i) => label(r, i, story.reads.length, true));
      story.sends.forEach((r, i) => label(r, i, story.sends.length, false));
    }
  };
}

// ---- Finance: the desk that empties ----
// A low-poly office desk drawn as a wireframe (white outlines, each face hiding the lines behind it),
// seen through a real perspective camera that travels along a curve for the ending.
// act 1  the desk is buried: untidy piles of invoices, bills and credit notes, loose sheets everywhere
// act 2  every sheet stands up and finds its partner (a request and its order); a light checks each pair
// act 3  the checked pairs fly into the laptop. the desk is clear, and the reader's scroll runs the
//        camera into the laptop: its screen grows to fill the frame and the month's count runs on it.
//        the proof is not a tidy stack of paper: it is no paper.

type P2 = [number, number];
const SHEETS = 60; // 30 requests and their 30 orders
const PILES: { at: P2; say: string }[] = [
  { at: [-150, -60], say: "Which order was it?" },
  { at: [-70, 120], say: "Company tax ID?" },
  { at: [60, 40], say: "Retype it by hand" },
  { at: [190, -40], say: "Wrong address, redo" },
  { at: [140, 130], say: "Tax invoice, please" },
];
const PER_PILE = 9; // the rest lie loose on the desk
const KINDS = ["INVOICE", "BILL", "CREDIT NOTE"]; // written on the sheets you can see the face of
const DESK = { a: 270, b: 215 }; // half-size of the desk top
const LAPTOP: P2 = [40, -130];
const papers = (() => {
  const rnd = seeded(21);
  return Array.from({ length: SHEETS }, (_, i) => {
    const pile = i < PILES.length * PER_PILE ? Math.floor(i / PER_PILE) : -1;
    const level = pile < 0 ? 0 : i % PER_PILE;
    return {
      a: pile < 0 ? rnd() * 400 - 200 : PILES[pile].at[0] + (rnd() - 0.5) * 16,
      b: pile < 0 ? rnd() * 300 - 120 : PILES[pile].at[1] + (rnd() - 0.5) * 16,
      turn: pile < 0 ? rnd() * Math.PI : (rnd() - 0.5) * 0.6,
      z: level * 6,
      order: rnd(),
      kind: pile < 0 || level === PER_PILE - 1 ? KINDS[i % KINDS.length] : "",
    };
  });
})();
const mix = (a: P2[], b: P2[], k: number): P2[] => a.map(([x, y], i) => [x + (b[i][0] - x) * k, y + (b[i][1] - y) * k]);

const invoiceStory: Draw = (ctx, w, h, p, t, k) => {
  const s = Math.min(w / 640, h / 420);
  const cx = w / 2;
  const cy = h / 2 - 20 * s;
  const small = w < 520;
  ctx.font = `${small ? 11 : 13}px Arial, Helvetica, sans-serif`;
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";

  // A real camera on a curved path. Nothing in the scene moves or tilts for the ending: the camera does.
  //   rest   far away and high over the front corner, on a long lens: the desk looks almost flat
  //   ending it travels along a curve, over and round, to arrive square in front of the laptop's screen,
  //          and keeps going until the screen fills the frame. the lens widens as it closes in, which
  //          is the dolly-zoom rush: the screen holds while everything around it stretches away
  const ride = smooth(0, 0.6, k); // the ride is over by 60% of the run; the rest of the run counts the month
  // the laptop's screen is real HTML (a 16:10 desktop, laid over the canvas), mapped onto the screen in
  // the scene for the whole story. so the screen in the scene takes that element's proportions...
  const card = ctx.canvas.parentElement?.querySelector<HTMLElement>("[data-screen]") ?? null;
  const cardW = card?.offsetWidth || 576;
  const cardH = card?.offsetHeight || 250;
  const SCREEN_W = 156;
  const screenH = (SCREEN_W * cardH) / cardW;
  const leanB = -26 / 107.2; // the screen leans back: for each unit up its face, this much away from us...
  const leanZ = 104 / 107.2; // ...and this much up
  const foot = [LAPTOP[0], LAPTOP[1] - 52, 5]; // middle of the screen's bottom edge, on the hinge
  const onScreen = (u: number, v: number) => [foot[0] + (u - 0.5) * SCREEN_W, foot[1] + leanB * screenH * (1 - v), foot[2] + leanZ * screenH * (1 - v)]; // u across, v down
  const unit = (v: number[]) => {
    const n = Math.hypot(v[0], v[1], v[2]);
    return [v[0] / n, v[1] / n, v[2] / n];
  };
  const cross = (m: number[], n: number[]) => [m[1] * n[2] - m[2] * n[1], m[2] * n[0] - m[0] * n[2], m[0] * n[1] - m[1] * n[0]];
  const dot = (m: number[], n: number[]) => m[0] * n[0] + m[1] * n[1] + m[2] * n[2];
  const tiltA = (35 * Math.PI) / 180;
  const fromRest = [0.7071 * Math.cos(tiltA), 0.7071 * Math.cos(tiltA), Math.sin(tiltA)]; // where the camera sits at rest, as a direction
  const fromOver = unit([0.25, 0.7, 1]); // the top of the curve: higher, and swung toward the front
  const fromFront = unit([0, 104, 26]); // straight out of the laptop's leaning screen, so it arrives square-on
  // a curve through those three directions (a quadratic Bézier, kept at unit length)
  const from = unit([0, 1, 2].map((n) => (1 - ride) ** 2 * fromRest[n] + 2 * ride * (1 - ride) * fromOver[n] + ride ** 2 * fromFront[n]));
  const far = Math.exp(Math.log(4200) + (Math.log(250) - Math.log(4200)) * ride); // distance from what it looks at
  const fill = cardW / SCREEN_W; // ...and the camera stops at the size where the screen is exactly the card
  const size = Math.exp(Math.log(0.88 * s) + (Math.log(fill) - Math.log(0.88 * s)) * ride); // how big its subject appears
  const lens = size * far; // long when far, wide when near
  // what it looks at: the middle of the desk, sliding to the middle of the screen early in the ride
  const turnTo = smooth(0, 0.5, ride);
  const mid = onScreen(0.5, 0.5);
  const look = [mid[0] * turnTo, mid[1] * turnTo, mid[2] * turnTo];
  const eye = [0, 1, 2].map((n) => look[n] + from[n] * far);
  const fwd = unit([0, 1, 2].map((n) => look[n] - eye[n]));
  const right = unit(cross([0, 0, 1], fwd));
  const up = cross(fwd, right);
  const view = (a: number, b: number, z: number) => {
    const v = [a - eye[0], b - eye[1], z - eye[2]];
    const depth = Math.max(40, dot(v, fwd)); // never let a point pass behind the lens
    // at rest the desk sits a little above centre; by the end of the ride the screen is dead centre, where the card is
    return { x: cx + (dot(v, right) * lens) / depth, y: h / 2 - 20 * s * (1 - ride) - (dot(v, up) * lens) / depth, scale: lens / depth };
  };
  const spot = (a: number, b: number, z: number): P2 => {
    const q = view(a, b, z);
    return [q.x, q.y];
  };
  const lying = (a: number, b: number, turn: number, z: number): P2[] =>
    ([[-46, -33], [46, -33], [46, 33], [-46, 33]] as P2[]).map(([x, y]) =>
      spot(a + x * Math.cos(turn) - y * Math.sin(turn), b + x * Math.sin(turn) + y * Math.cos(turn), z)
    );
  // one flat face: filled with the page colour so it hides what is behind it, outlined in white.
  // g (how light the face would be if shaded) only sets how bright its outline is
  const face = (pts: P2[], g: number, alpha = 1) => {
    const line = Math.round(150 + Math.min(105, g * 0.5));
    ctx.fillStyle = `rgb(17 17 17 / ${alpha})`;
    ctx.strokeStyle = `rgb(${line} ${line} ${line} / ${alpha})`;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    pts.forEach(([x, y], n) => (n ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  };
  // a block: its top and the two sides facing us, lit from the upper left
  const block = (a0: number, b0: number, z0: number, a1: number, b1: number, z1: number, g: number, alpha = 1) => {
    face([spot(a0, b1, z1), spot(a1, b1, z1), spot(a1, b1, z0), spot(a0, b1, z0)], g * 0.66, alpha);
    face([spot(a1, b0, z1), spot(a1, b1, z1), spot(a1, b1, z0), spot(a1, b0, z0)], g * 0.44, alpha);
    face([spot(a0, b0, z1), spot(a1, b0, z1), spot(a1, b1, z1), spot(a0, b1, z1)], g, alpha);
  };
  // a six-sided pot or mug, narrower at the foot (r0) than the rim (r1)
  const hex = (a: number, b: number, r0: number, r1: number, z0: number, z1: number, g: number, alpha = 1) => {
    const ring = (r: number, z: number) => Array.from({ length: 6 }, (_, n) => spot(a + r * Math.cos((n * Math.PI) / 3), b + r * Math.sin((n * Math.PI) / 3), z));
    const foot = ring(r0, z0);
    const rim = ring(r1, z1);
    for (const n of [5, 0, 1, 2]) {
      // only the sides turned toward us, each a little darker as it turns away from the light
      const m = (n + 1) % 6;
      face([rim[n], rim[m], foot[m], foot[n]], g * [0.5, 0.42, 0.62, 0.78][[5, 0, 1, 2].indexOf(n)], alpha);
    }
    face(rim, g, alpha);
  };

  const act1 = 1 - smooth(0.15, 0.32, p);
  const sweep = smooth(0.42, 0.6, p); // the checking light crosses the pairs
  const file = smooth(0.64, 0.88, p); // the pairs fly into the laptop
  const gridLeft = cx - 276 * s;
  // the desk is there under the mess, steps back while the sheets stand up in pairs, and returns for the ending
  // ...and dissolves as the camera goes into the screen
  const deskIn = Math.max(1 - smooth(0.2, 0.36, p), smooth(0.6, 0.72, p)) * (1 - smooth(0.46, 0.6, k));

  // the laptop's screen, as the camera sees it: bottom-left, bottom-right, top-right, top-left
  const [la, lb] = LAPTOP;
  const corner = (u: number, v: number): P2 => {
    const q = onScreen(u, v);
    return spot(q[0], q[1], q[2]);
  };
  const screen: P2[] = [corner(0, 1), corner(1, 1), corner(1, 0), corner(0, 0)];
  const screenMid = corner(0.5, 0.5);
  const lidUp = Math.max(1 - smooth(0.2, 0.36, p), smooth(0.6, 0.72, p)); // the laptop is there whenever the desk is, and stays for the ride

  if (deskIn > 0.02) {
    const { a: da, b: db } = DESK;
    // legs at the back, the drawer unit, then the legs in front, then the top over all of them
    for (const [x, y] of [[-da + 16, -db + 16], [da - 30, -db + 16], [-da + 16, db - 30]] as P2[]) block(x, y, -230, x + 14, y + 14, -14, 62, deskIn);
    block(110, -db + 24, -170, da - 24, db - 24, -14, 74, deskIn);
    for (const z of [-66, -118]) face([spot(da - 24, -db + 40, z), spot(da - 24, db - 40, z)], 60, deskIn); // the drawers
    block(da - 30, db - 30, -230, da - 16, db - 16, -14, 62, deskIn);
    block(-da, -db, -14, da, db, 0, 96, deskIn);

    // the plant: a faceted pot and five leaves, each folded down its middle into a light and a dark half
    const [pa, pb] = [-205, -150];
    hex(pa, pb, 17, 24, 0, 40, 150, deskIn);
    const [px, py] = spot(pa, pb, 40);
    const leaf = view(pa, pb, 40).scale; // screen pixels per scene unit, at the plant
    for (const [dx, dy] of [[-40, -30], [-18, -62], [6, -74], [30, -56], [44, -24]] as P2[]) {
      const tip: P2 = [px + dx * leaf, py + dy * leaf];
      const mid: P2 = [(px + tip[0]) / 2, (py + tip[1]) / 2];
      const nx = -dy * 0.2 * leaf;
      const ny = dx * 0.2 * leaf;
      face([[px, py], [mid[0] + nx, mid[1] + ny], tip], 176, deskIn);
      face([[px, py], [mid[0] - nx, mid[1] - ny], tip], 112, deskIn);
    }

  }
  // the laptop: a thin base and the lid behind the screen. it does not dissolve with the desk
  if (lidUp > 0.02) {
    // the deck is as deep as the screen is tall, like a real laptop: keyboard above, trackpad below
    const deck = screenH + 8;
    block(la - 84, lb - 52, 0, la + 84, lb - 52 + deck, 5, 150, lidUp);
    face([spot(la - 70, lb - 44, 5.5), spot(la + 70, lb - 44, 5.5), spot(la + 70, lb - 52 + deck * 0.56, 5.5), spot(la - 70, lb - 52 + deck * 0.56, 5.5)], 96, lidUp);
    face([spot(la - 24, lb - 52 + deck * 0.64, 5.5), spot(la + 24, lb - 52 + deck * 0.64, 5.5), spot(la + 24, lb - 52 + deck * 0.92, 5.5), spot(la - 24, lb - 52 + deck * 0.92, 5.5)], 96, lidUp);
    face([corner(-0.04, 1), corner(1.04, 1), corner(1.04, -0.06), corner(-0.04, -0.06)], 150, lidUp); // the lid, a little larger than the screen
  }

  const sheets = papers.map((q, i) => {
    const messy = lying(q.a, q.b, q.turn, q.z + 1);

    // paired: upright, side by side with its partner, in a tidy grid of 30 pairs
    const pair = Math.floor(i / 2);
    const gx = gridLeft + (pair % 6) * 92 * s + 46 * s + (i % 2 ? 20 : -20) * s;
    const gy = cy + 20 * s + (Math.floor(pair / 6) - 2) * 58 * s;
    const paired: P2[] = [[gx - 17 * s, gy - 22 * s], [gx + 17 * s, gy - 22 * s], [gx + 17 * s, gy + 22 * s], [gx - 17 * s, gy + 22 * s]];

    // gone: shrunk to a point in the middle of the laptop's screen, pair by pair
    const gone = paired.map(() => screenMid);
    const pairUp = smooth(0.22 + q.order * 0.1, 0.4 + q.order * 0.1, p);
    const fly = smooth((pair / 30) * 0.6, (pair / 30) * 0.6 + 0.4, file);
    const c = mix(mix(messy, paired, pairUp), gone, fly);
    const depthMessy = (q.a + q.b) * 10 + q.z;
    return { c, depth: depthMessy + (pair * 100 - depthMessy) * pairUp, gx, gy, pairUp, fly, i, kind: q.kind };
  });
  sheets.sort((m, n) => m.depth - n.depth);

  for (const { c, gx, gy, pairUp, fly, i, kind } of sheets) {
    if (fly > 0.98) continue;
    const checked = pairUp > 0.95 && gx < gridLeft + sweep * 560 * s;
    // paper: the brightest outlines in the picture
    const g = checked || pairUp < 0.5 ? 245 : 165;
    ctx.fillStyle = `rgb(17 17 17 / ${1 - fly * fly})`;
    ctx.strokeStyle = `rgb(${g} ${g} ${g} / ${1 - fly * fly})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    c.forEach(([x, y], n) => (n ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // while it lies in the mess: its name across the top, like a page, always the right way up
    if (kind && pairUp < 0.6) {
      ctx.save();
      ctx.transform(
        (c[1][0] - c[0][0]) / 92, (c[1][1] - c[0][1]) / 92,
        (c[3][0] - c[0][0]) / 66, (c[3][1] - c[0][1]) / 66,
        (c[0][0] + c[2][0]) / 2, (c[0][1] + c[2][1]) / 2
      );
      ctx.rotate(c[3][0] - c[0][0] >= 0 ? Math.PI / 2 : -Math.PI / 2);
      ctx.font = "bold 8px Arial, Helvetica, sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = `rgb(245 245 245 / ${1 - pairUp / 0.6})`;
      ctx.fillText(kind, 0, -32);
      ctx.strokeStyle = `rgb(245 245 245 / ${0.4 * (1 - pairUp / 0.6)})`;
      ctx.lineWidth = 1;
      [-22, -12, -4].forEach((y, n) => {
        ctx.beginPath();
        ctx.moveTo(-24, y);
        ctx.lineTo(n === 2 ? 4 : 24, y);
        ctx.stroke();
      });
      ctx.restore();
    }

    // while paired: three short lines of "text" on the page
    const flat = pairUp * (1 - fly * 3);
    if (flat > 0.6) {
      ctx.strokeStyle = `rgb(245 245 245 / ${0.45 * flat})`;
      ctx.lineWidth = 1;
      [-9, -2, 5].forEach((dy, n) => {
        ctx.beginPath();
        ctx.moveTo(gx - 10 * s, gy + dy * s);
        ctx.lineTo(gx + (n === 2 ? 2 : 10) * s, gy + dy * s);
        ctx.stroke();
      });
    }
    // the match: a short blue tie between a request and its order, once checked
    if (i % 2 === 0 && checked && fly < 0.2) {
      ctx.strokeStyle = `rgb(59 130 246 / ${1 - fly * 5})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(gx + 17 * s, gy);
      ctx.lineTo(gx + 23 * s, gy);
      ctx.stroke();
    }
  }

  // the coffee, nearest the viewer, so drawn over the paper: a saucer and a faceted mug
  if (deskIn > 0.02) {
    hex(-150, 150, 30, 32, 0, 3, 190, deskIn);
    hex(-150, 150, 12, 16, 3, 30, 226, deskIn);
    hex(-150, 150, 0, 11, 26, 26.5, 60, deskIn); // the coffee itself
  }

  // the checking light
  if (sweep > 0.01 && sweep < 0.99) {
    const x = gridLeft + sweep * 560 * s;
    ctx.strokeStyle = "rgb(59 130 246 / 0.9)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x, cy - 130 * s);
    ctx.lineTo(x, cy + 170 * s);
    ctx.stroke();
  }

  // put the real card on the screen: a perspective transform that carries its own box onto the four
  // screen corners. when the camera arrives square-on at the right distance this is no transform at all,
  // so nothing is swapped or faded: the card was the screen all along
  if (card) {
    const ox = card.offsetLeft;
    const oy = card.offsetTop;
    const [x0, y0] = [screen[3][0] - ox, screen[3][1] - oy]; // top-left
    const [x1, y1] = [screen[2][0] - ox, screen[2][1] - oy]; // top-right
    const [x2, y2] = [screen[1][0] - ox, screen[1][1] - oy]; // bottom-right
    const [x3, y3] = [screen[0][0] - ox, screen[0][1] - oy]; // bottom-left
    const dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3;
    const dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3;
    const den = dx1 * dy2 - dy1 * dx2;
    const g = (sx * dy2 - sy * dx2) / den;
    const hh = (dx1 * sy - dy1 * sx) / den;
    const m = [
      (x1 - x0 + g * x1) / cardW, (y1 - y0 + g * y1) / cardW, 0, g / cardW,
      (x3 - x0 + hh * x3) / cardH, (y3 - y0 + hh * y3) / cardH, 0, hh / cardH,
      0, 0, 1, 0,
      x0, y0, 0, 1,
    ];
    card.style.transformOrigin = "0 0";
    card.style.transform = `matrix3d(${m.map((n) => n.toFixed(6)).join(",")})`;
    card.style.opacity = String(lidUp);
    card.style.setProperty("--tidy", file.toFixed(3)); // 0: files all over its desktop. 1: swept up, the app open
  }

  const say = (text: string, x: number, y: number, alpha: number) => words(ctx, text, x, y, "center", alpha);
  // act 1 words: one above each pile
  if (act1 > 0.01) {
    if (small) say(PILES.slice(0, 2).map((q) => q.say).join("   "), cx, h - 14, act1);
    else
      PILES.forEach(({ at, say: text }) => {
        const top = lying(at[0], at[1], 0, PER_PILE * 6 + 36);
        say(text, (top[0][0] + top[2][0]) / 2, (top[0][1] + top[2][1]) / 2, act1);
      });
  }
  say("Every request finds its order", cx, 16, smooth(0.34, 0.44, p) * (1 - smooth(0.58, 0.66, p)));
  say("Each pair is checked before the invoice is sent", cx, h - 16, smooth(0.42, 0.5, p) * (1 - smooth(0.6, 0.68, p)));
  say("No paper left. Keep scrolling", cx, h - 16, smooth(0.9, 1, file) * (1 - smooth(0.2, 0.45, k)));
};

// ---- the four stories ----

const draws = [
  makeStory({
    mesh: icosahedron,
    seed: 7,
    asked: ["Is it in stock?", "Where is my order?", "Does it fit 5 kg?", "Can I get a tax invoice?", "Do you ship today?"],
    reads: ["Customer's question", "Product data", "Order data"],
    sends: ["Reply to the customer", "Hand over to staff"],
    phoneReads: "Reads the question, product data and order data",
    phoneSends: "Replies, or hands over to staff",
  }),
  invoiceStory,
  infraStory,
  orderStory,
];

const labels = [
  "Scattered customer questions become a network that reads product and order data, then collapse into a chat's typing bubble",
  "A low-poly desk buried in invoices, bills and credit notes; the sheets pair up, are checked, and fly into the laptop, leaving the desk clear with the count on its screen",
  "One server inside a dashed on-premise boundary grows into a stack, more stacks rise beside it behind a load balancer, then the stacks land on a globe as three linked sites; one site goes dark, the others carry it, and an operations console forms around the globe",
  "Boxes from three chutes pile into a crooked heap and are carried off one at a time; a conveyor and robot arm straighten them into a line; the arm stamps each box with its order, courier and tracking record, and sets aside the one that needs a person",
];

export const StoryVisual = ({ index, getP, getK }: { index: number; getP: () => number; getK: () => number }) => (
  <StoryCanvas getP={getP} getK={getK} draw={draws[index]} label={labels[index]} />
);

// ---- the cards: one small piece of real interface per work. k runs 0 to 1 with the reader's scroll ----

const frame = "w-full max-w-xl rounded-xl border border-neutral-800 bg-neutral-950/90 p-5 md:p-6";
const pill = "rounded-2xl px-3 py-1.5 text-sm transition-colors duration-300";

// share and beforeShare are how much of the track each bar fills, 0 to 1
function Bars({ before, now, share, beforeShare = 1 }: { before: string; now: string; share: number; beforeShare?: number }) {
  return (
    <div className="space-y-2 pt-4 text-sm">
      <div className="flex items-center gap-3">
        <span className="w-14 text-neutral-400">Before</span>
        <span className="flex-1">
          <span className="block h-2 rounded-full bg-neutral-700" style={{ width: `${beforeShare * 100}%` }} />
        </span>
        <span className="w-14 text-right tabular-nums text-neutral-400">{before}</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="w-14 text-neutral-100">Now</span>
        <span className="flex-1">
          <span className="block h-2 rounded-full bg-blue-500" style={{ width: `${share * 100}%` }} />
        </span>
        <span className="w-14 text-right tabular-nums text-neutral-100">{now}</span>
      </div>
    </div>
  );
}

const Caption = ({ children }: { children: string }) => <figcaption className="mt-3 text-xs text-neutral-400">{children}</figcaption>;

function ChatCard({ k }: { k: number }) {
  const waited = k * 5.2; // inside the measured 3–9 s
  const replied = k >= 1;
  return (
    <figure className={frame}>
      <div className="flex flex-col gap-3 text-sm md:text-base">
        <p className="max-w-[80%] self-start rounded-2xl rounded-bl-sm bg-neutral-800 px-4 py-2 text-neutral-100">Is this box strong enough for 5 kg?</p>
        {/* the reply keeps its place from the start, so nothing jumps when it lands */}
        <div className="relative max-w-[80%] self-end">
          <p className={`rounded-2xl rounded-br-sm bg-blue-500 px-4 py-2 text-white ${replied ? "" : "invisible"}`}>Yes. It holds up to 8 kg, and your size is in stock.</p>
          <p data-land className={`absolute right-0 top-0 flex gap-1 rounded-2xl bg-blue-500/20 px-4 py-3 ${replied ? "invisible" : ""}`} aria-label="The agent is replying">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-300" style={{ animationDelay: `${i * 0.2}s` }} />
            ))}
          </p>
        </div>
      </div>
      <div className="mt-4 h-px bg-neutral-800" />
      <Bars before="29 s" now={`${waited.toFixed(1)} s`} share={waited / 29} />
      <Caption>Example conversation. Keep scrolling to run the clock. Measured replies take 3–9 seconds.</Caption>
    </figure>
  );
}

// The finance story's laptop screen: a real 16:10 desktop. The canvas maps this element onto the screen
// in the scene (data-screen), so it is small and in perspective on the desk and exactly itself when the
// camera arrives in front of it. The canvas also sets --tidy on it, 0 to 1:
//   0  the desktop is as messy as the desk: stray files everywhere, at odd angles, no app
//   1  the files have been swept into the middle and are gone, and the app's window is open
const STRAY = [
  ["INV_0412.pdf", 6, 10, -8], ["bill (3).pdf", 24, 6, 5], ["credit note FINAL.pdf", 44, 12, -4], ["scan0007.jpg", 68, 7, 9],
  ["tax id.xlsx", 86, 14, -6], ["INV copy 2.pdf", 10, 36, 7], ["untitled.pdf", 30, 30, -10], ["INV_0412 (1).pdf", 60, 34, 4],
  ["receipt_old.pdf", 82, 40, -7], ["address list.xlsx", 4, 64, 6], ["bill_final_v2.pdf", 22, 70, -5], ["credit note.pdf", 46, 62, 8],
  ["scan0008.jpg", 70, 68, -9], ["INV redo.pdf", 88, 72, 5],
] as const; // name, left %, top %, turn in degrees

// one file, as line art: a page with a folded corner
const Doc = () => (
  <svg viewBox="0 0 14 18" className="h-auto w-full" fill="none" stroke="currentColor" strokeWidth="1">
    <path d="M1 1h8l4 4v12H1z M9 1v4h4" />
  </svg>
);
const Tick = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 12 12" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 6.4l2.3 2.3 4.7-5" />
  </svg>
);

// the invoices that arrive, newest first as the reader scrolls. `held` is the one the system would not guess at
const ARRIVALS = [
  { code: "INV-6089", w: "62%" },
  { code: "CN-0214", w: "48%" },
  { code: "INV-6090", w: "70%" },
  { code: "INV-6091", w: "40%", held: true },
  { code: "INV-6092", w: "56%" },
];
const ease = "cubic-bezier(0.16, 1, 0.3, 1)";

function LedgerCard({ k }: { k: number }) {
  // the app is designed at 560 px wide. on a smaller laptop screen (a phone) it is scaled down whole,
  // so its text and controls keep their proportions instead of wrapping and clipping
  const screen = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = screen.current;
    if (!el) return;
    const fit = () => el.style.setProperty("--s", String(Math.min(1, el.clientWidth / 560)));
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    fit();
    return () => ro.disconnect();
  }, []);
  const arrived = Math.min(ARRIVALS.length, Math.floor(k * (ARRIVALS.length + 0.999)));
  const shown = ARRIVALS.slice(0, arrived).reverse(); // newest on top
  const latest = shown[0];
  return (
    <figure ref={screen} data-screen className="relative aspect-[16/10] w-[88%] max-w-[560px] overflow-hidden rounded-lg border border-neutral-800 bg-neutral-950 will-change-transform">
      {STRAY.map(([name, left, top, turn]) => (
        <div
          key={name}
          aria-hidden
          className="absolute flex w-[13%] flex-col items-center gap-1 text-neutral-300"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            opacity: "calc(1 - var(--tidy, 0))",
            // each file slides toward the middle of the screen and shrinks as it is swept up
            transform: `translate(calc(var(--tidy, 0) * ${44 - left} * 1%), calc(var(--tidy, 0) * ${40 - top} * 1%)) rotate(${turn}deg) scale(calc(1 - var(--tidy, 0) * 0.5))`,
          }}
        >
          <span className="block w-[38%]">
            <Doc />
          </span>
          <span className="w-full truncate text-center text-[10px] leading-tight text-neutral-400">{name}</span>
        </div>
      ))}

      {/* the app: a window that opens over the cleared desktop */}
      <div className="absolute inset-[4%]" style={{ opacity: "var(--tidy, 0)", transform: "scale(calc(0.95 + var(--tidy, 0) * 0.05))" }}>
      <div
        className="absolute left-0 top-0 flex origin-top-left flex-col overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900 text-[11px] text-neutral-300 shadow-[0_12px_32px_rgb(0_0_0/0.5)]"
        style={{ width: "calc(100% / var(--s, 1))", height: "calc(100% / var(--s, 1))", transform: "scale(var(--s, 1))" }}
      >
        {/* window bar */}
        <div className="flex h-7 shrink-0 items-center gap-2 border-b border-neutral-800 px-3">
          <span className="flex gap-1.5" aria-hidden>
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-2 w-2 rounded-full bg-neutral-700" />
            ))}
          </span>
          <span className="ml-2 text-neutral-400">Tax invoices</span>
          <span className="ml-auto flex items-center gap-2 text-neutral-400">
            Auto-send
            <span className="flex h-3.5 w-6 items-center justify-end rounded-full bg-blue-500 px-0.5" aria-label="on">
              <span className="h-2.5 w-2.5 rounded-full bg-white" />
            </span>
          </span>
        </div>

        <div className="flex min-h-0 flex-1">
          {/* sidebar */}
          <nav aria-hidden className="flex w-[25%] shrink-0 flex-col gap-0.5 whitespace-nowrap border-r border-neutral-800 p-2">
            {["Invoices", "Credit notes", "Needs review", "Settings"].map((item, i) => (
              <span key={item} className={`flex items-center justify-between rounded-md px-2 py-1.5 ${i === 0 ? "bg-neutral-800 text-neutral-100" : "text-neutral-400"}`}>
                {item}
                {i === 2 && arrived >= 4 && <span className="rounded-full bg-neutral-700 px-1.5 text-[10px] text-neutral-200">1</span>}
              </span>
            ))}
          </nav>

          {/* the month */}
          <div className="flex min-w-0 flex-1 flex-col p-3">
            <div className="flex items-end justify-between gap-3">
              <p className="text-4xl leading-none tabular-nums text-neutral-100">{Math.round(k * 6092).toLocaleString("en-US")}</p>
              <p className="flex items-center gap-1 rounded-full bg-blue-500/15 px-2 py-1 text-blue-200">
                <Tick className="h-3 w-3" />0 mismatches
              </p>
            </div>
            {/* how far through the month the scroll has run */}
            <div className="mt-2 h-0.5 rounded-full bg-neutral-800">
              <div className="h-full rounded-full bg-blue-500" style={{ width: `${k * 100}%` }} />
            </div>
            <ul className="mt-2 min-h-0 flex-1 overflow-hidden">
              {shown.map((row) => (
                <li
                  key={row.code}
                  className="flex items-center gap-2 border-b border-neutral-800/70 py-1.5 motion-reduce:animate-none"
                  style={{ animation: `v2-row 0.35s ${ease}` }}
                >
                  <span className="w-3 shrink-0 text-neutral-500">
                    <Doc />
                  </span>
                  <span className="w-16 shrink-0 tabular-nums text-neutral-200">{row.code}</span>
                  {/* the buyer's name, as a bar: this is an example, not a real customer */}
                  <span className="h-1.5 rounded-full bg-neutral-700" style={{ width: `calc(${row.w} * 0.5)` }} aria-hidden />
                  {row.held ? (
                    <span className="ml-auto rounded-full border border-neutral-700 px-2 py-0.5 text-neutral-300">Review</span>
                  ) : (
                    <span className="ml-auto flex items-center gap-1 rounded-full bg-blue-500/15 px-2 py-0.5 text-blue-200">
                      <Tick className="h-2.5 w-2.5" />
                      Sent
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* the toast: pops for each arrival */}
        {latest && (
          <div
            key={latest.code}
            role="status"
            className="absolute bottom-3 right-3 flex items-center gap-2 rounded-xl border border-neutral-700 bg-neutral-800 py-2 pl-2 pr-3 shadow-[0_8px_24px_rgb(0_0_0/0.45)] motion-reduce:animate-none"
            style={{ animation: `v2-toast 0.4s ${ease}` }}
          >
            <span className={`flex h-5 w-5 items-center justify-center rounded-full ${latest.held ? "bg-neutral-600 text-neutral-100" : "bg-blue-500 text-white"}`}>
              {latest.held ? <span className="text-[11px] font-bold leading-none">?</span> : <Tick className="h-3 w-3" />}
            </span>
            <span className="leading-tight">
              <span className="block text-neutral-100">{latest.held ? "Held for a person" : "Invoice sent"}</span>
              <span className="block text-[10px] text-neutral-400">{latest.code} · {latest.held ? "details unclear" : "matched to its order"}</span>
            </span>
          </div>
        )}
      </div>
      </div>
    </figure>
  );
}

function OrdersCard({ k }: { k: number }) {
  const pct = Math.round(64 + k * 32);
  return (
    <figure className={frame}>
      <div className="flex items-center justify-between gap-4 text-sm md:text-base">
        <p className="text-neutral-100">76 orders, one run</p>
        <p data-land className={`${pill} whitespace-nowrap ${k >= 1 ? "bg-blue-500 text-white" : "bg-blue-500/20 text-blue-200"}`}>
          {k >= 1 ? "Shipped in 1.4 min" : "Arranging shipment"}
        </p>
      </div>
      <div className="mt-4 h-px bg-neutral-800" />
      <Bars before="64%" now={`${pct}%`} share={pct / 100} beforeShare={0.64} />
      <Caption>Share of orders shipped with no manual step. Keep scrolling. Measured: 96%, up from 64%.</Caption>
    </figure>
  );
}

const cards = [ChatCard, LedgerCard, null, null]; // infrastructure and orders are step scenes with no card

export function StoryCard({ index, k }: { index: number; k: number }) {
  const Card = cards[index];
  return Card ? <Card k={k} /> : null;
}
