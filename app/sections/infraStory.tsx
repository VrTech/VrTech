"use client";

// /v2, the Infrastructure story: how an on-premise platform is set up, in three steps.
//   act 1  one server we own, inside a dashed "on-premise" boundary. requests come to it     (privacy)
//   act 2  it grows into a stack, more stacks rise beside it, a load balancer shares the work (scaling)
//   act 3  the stacks lift off and land on a globe as three linked sites                      (high availability)
//   run    one site goes dark and the others carry it; the globe settles into the operations
//          console's map and the console forms round it; the site rejoins
// The canvas draws the globe exactly inside the console's empty map slot ([data-map]).
import { smooth, words } from "./workStories";

type P = [number, number];
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const BLUE = "59 130 246";
const RACKS = [-168, -84, 0, 84, 168]; // where each stack stands along the row
const HOME = [0, 0, 1, 2, 2]; // which site each stack ends up at
const SITES: [number, number][] = [[0.42, -0.85], [-0.12, 0.05], [0.36, 0.9]]; // latitude, longitude

// Three scroll steps: On-premise, Scaling, High availability. The scroll moves between the steps;
// while the reader rests on one, it keeps animating on its own (requests arriving, stacks scaling
// up and down, a site dropping out and rejoining).
export const infraStep = (p: number) => (p < 0.33 ? 0 : p < 0.66 ? 1 : 2);
const clamp = (x: number) => Math.min(1, Math.max(0, x));

export const infraStory = (ctx: CanvasRenderingContext2D, w: number, h: number, p: number, t: number) => {
  const a = clamp((p - 0.22) / 0.2); // step 1 to step 2
  const b = clamp((p - 0.56) / 0.2); // step 2 to step 3
  const k = 0;
  const host = ctx.canvas.parentElement;
  const slotEl = host?.querySelector<HTMLElement>("[data-map]");
  const shell = host?.querySelector<HTMLElement>("[data-console]");
  const cr = ctx.canvas.getBoundingClientRect();
  const sr = slotEl?.getBoundingClientRect();
  const slot = sr ? { x: sr.left - cr.left, y: sr.top - cr.top, w: sr.width, h: sr.height } : { x: w * 0.2, y: h * 0.25, w: w * 0.6, h: h * 0.5 };
  shell?.style.setProperty("--in", smooth(0.22, 0.42, k).toFixed(3));

  const fit = Math.min(w / 700, h / 600);
  const out = smooth(0, 0.6, a); // the view pulls back from one server to the whole row
  const S = lerp(2.3, 1, out) * fit;
  const ox = w / 2;
  const oy = h / 2 + lerp(10, 30, out) * fit;
  const fly = smooth(0, 0.75, b); // the stacks leave the floor for the globe
  const floor = 1 - smooth(0, 0.5, fly);
  const cyc = (t % 9) / 9; // in step 3, site B drops out and rejoins every nine seconds
  const down = smooth(0.35, 0.42, cyc) * (1 - smooth(0.7, 0.78, cyc)) * smooth(0.95, 1, b);
  const settle = smooth(0, 0.26, k);

  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.textBaseline = "middle";
  ctx.font = "13px ui-sans-serif, system-ui, sans-serif";

  // isometric: x runs down-right, y runs down-left, z is up
  const iso = (x: number, y: number, z: number, o: P = [ox, oy], sc = S): P => [o[0] + (x - y) * 0.866 * sc, o[1] + (x + y) * 0.5 * sc - z * sc];
  const shape = (pts: P[], a: number, fill = true, dash = false) => {
    if (a <= 0.01) return;
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = `rgb(17 17 17 / ${Math.min(1, a * 1.5)})`;
      ctx.fill();
    }
    ctx.setLineDash(dash ? [5, 5] : []);
    ctx.strokeStyle = `rgb(245 245 245 / ${a})`;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.setLineDash([]);
  };

  // ---- the globe ----
  const gIn = smooth(0.1, 0.7, b);
  const rBig = Math.min(w, h) * 0.3;
  const R = lerp(rBig, slot.h * 0.4, settle);
  const gx = lerp(w / 2, slot.x + slot.w / 2, settle);
  const gy = lerp(h / 2, slot.y + slot.h / 2 + 4, settle);
  const spin = Math.sin(t * 0.25) * 0.22; // it rocks a little; the three sites never go round the back
  const sph = (lat: number, lon: number, lift = 1): [number, number, number] => {
    const x = Math.cos(lat) * Math.sin(lon + spin);
    const y0 = Math.sin(lat);
    const z0 = Math.cos(lat) * Math.cos(lon + spin);
    const y = y0 * Math.cos(0.3) - z0 * Math.sin(0.3);
    return [gx + x * R * lift, gy - y * R * lift, y0 * Math.sin(0.3) + z0 * Math.cos(0.3)];
  };
  if (gIn > 0.01) {
    const curve = (pts: [number, number, number][]) => {
      for (let i = 1; i < pts.length; i++) {
        ctx.strokeStyle = `rgb(245 245 245 / ${(pts[i][2] > 0 ? 0.3 : 0.07) * gIn})`;
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(pts[i - 1][0], pts[i - 1][1]); ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke();
      }
    };
    for (let la = -60; la <= 60; la += 30) curve(Array.from({ length: 49 }, (_, i) => sph((la * Math.PI) / 180, (i / 48) * Math.PI * 2)));
    for (let lo = 0; lo < 180; lo += 30) curve(Array.from({ length: 49 }, (_, i) => sph((i / 48) * Math.PI * 2, (lo * Math.PI) / 180)));
    ctx.strokeStyle = `rgb(245 245 245 / ${0.55 * gIn})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(gx, gy, R, 0, Math.PI * 2); ctx.stroke();

    // the links between sites, lifted off the surface, with requests travelling them
    [[0, 1], [1, 2], [0, 2]].forEach(([a, b], n) => {
      const live = a === 1 || b === 1 ? 1 - down : 1;
      const pts: P[] = Array.from({ length: 25 }, (_, i) => {
        const f = i / 24;
        const q = sph(lerp(SITES[a][0], SITES[b][0], f), lerp(SITES[a][1], SITES[b][1], f), 1 + 0.2 * Math.sin(Math.PI * f));
        return [q[0], q[1]];
      });
      const linkIn = smooth(0.7, 1, b) * gIn;
      ctx.setLineDash(live < 0.5 ? [4, 4] : []);
      ctx.strokeStyle = `rgb(${BLUE} / ${linkIn * (0.25 + 0.45 * live)})`;
      ctx.lineWidth = 1.3;
      ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
      ctx.setLineDash([]);
      const dots = n === 2 ? 3 + Math.round(down * 3) : Math.round(3 * live);
      for (let i = 0; i < dots; i++) {
        const f = ((t * 0.35 + i / dots + n * 0.3) % 1) * 24;
        const j = Math.min(23, Math.floor(f));
        ctx.fillStyle = `rgb(${BLUE} / ${linkIn})`;
        ctx.beginPath(); ctx.arc(lerp(pts[j][0], pts[j + 1][0], f - j), lerp(pts[j][1], pts[j + 1][1], f - j), 2.2, 0, Math.PI * 2); ctx.fill();
      }
    });
  }

  // ---- the floor: the on-premise boundary, the load balancer, and the requests ----
  const row = smooth(0.3, 0.7, a);
  const bx = lerp(62, 232, row);
  shape([iso(-bx, -62, 0), iso(bx, -62, 0), iso(bx, 172, 0), iso(-bx, 172, 0)], 0.45 * floor, false, true);
  const lbIn = smooth(0.7, 1, a) * floor;
  const lbx = 120;
  shape([iso(-lbx, 104, 0), iso(lbx, 104, 0), iso(lbx, 132, 0), iso(-lbx, 132, 0)], lbIn);
  shape([iso(-lbx, 104, 8), iso(lbx, 104, 8), iso(lbx, 132, 8), iso(-lbx, 132, 8)], lbIn);
  shape([iso(-lbx, 132, 0), iso(lbx, 132, 0), iso(lbx, 132, 8), iso(-lbx, 132, 8)], lbIn);
  shape([iso(lbx, 104, 0), iso(lbx, 132, 0), iso(lbx, 132, 8), iso(lbx, 104, 8)], lbIn);
  const rackIn = (i: number) => (i === 2 ? 1 : smooth(0.4 + (Math.abs(i - 2) - 1) * 0.15, 0.6 + (Math.abs(i - 2) - 1) * 0.15, a));
  const stream = (a: P, b: P, n: number, alpha: number, seed: number) => {
    for (let i = 0; i < n; i++) {
      const f = (t * 0.5 + i / n + seed) % 1;
      const q = iso(lerp(a[0], b[0], f), lerp(a[1], b[1], f), 2);
      ctx.fillStyle = `rgb(${BLUE} / ${alpha})`;
      ctx.beginPath(); ctx.arc(q[0], q[1], 2.4, 0, Math.PI * 2); ctx.fill();
    }
  };
  const arrive = floor;
  stream([0, 300], [0, lerp(36, 132, smooth(0.7, 0.9, a))], 5, arrive, 0);
  RACKS.forEach((x, i) => stream([x * 0.6, 104], [x, 36], 3, lbIn * rackIn(i), i * 0.23));

  // ---- the stacks. each is four servers; on the globe the same stacks are the site markers ----
  const units = 1 + 3 * smooth(0, 0.4, a); // the first server becomes a stack
  const rack = (o: P, sc: number, n: number, a: number, detail: boolean) => {
    for (let u = 0; u < Math.ceil(n); u++) {
      const ua = a * Math.min(1, n - u);
      const z0 = u * 21;
      const q = (x: number, y: number, z: number) => iso(x, y, z0 + z, o, sc);
      shape([q(-34, -30, 18), q(34, -30, 18), q(34, 30, 18), q(-34, 30, 18)], ua);
      shape([q(34, -30, 0), q(34, 30, 0), q(34, 30, 18), q(34, -30, 18)], ua);
      shape([q(-34, 30, 0), q(34, 30, 0), q(34, 30, 18), q(-34, 30, 18)], ua);
      if (!detail) continue;
      // the front of a server: drive bays, vents, and one light that blinks
      ctx.strokeStyle = `rgb(245 245 245 / ${ua * 0.55})`;
      ctx.lineWidth = 1;
      for (let d = 0; d < 3; d++) {
        const x = -28 + d * 13;
        ctx.beginPath(); [q(x, 30, 5), q(x + 9, 30, 5), q(x + 9, 30, 13), q(x, 30, 13)].forEach(([px, py], n2) => (n2 ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath(); ctx.stroke();
      }
      const led = q(27, 30, 9);
      ctx.fillStyle = `rgb(${BLUE} / ${ua * (0.5 + 0.5 * Math.sin(t * 3 + u * 1.7 + o[0] * 0.01))})`;
      ctx.beginPath(); ctx.arc(led[0], led[1], Math.max(1.4, 1.6 * sc), 0, Math.PI * 2); ctx.fill();
    }
  };
  RACKS.forEach((x, i) => {
    const site = sph(...SITES[HOME[i]]);
    const from = iso(x, 0, 0);
    const side = (i === 0 || i === 3 ? -1 : i === 2 ? 0 : 1) * 9 * (R / rBig); // two stacks share a site, side by side
    const o: P = [lerp(from[0], site[0] + side, fly), lerp(from[1], site[1] + 6 * (R / rBig), fly)];
    const sc = lerp(S, 0.2 * fit * (R / rBig) * 1.4, fly);
    const dim = HOME[i] === 1 ? 1 - down * 0.75 : 1;
    const breathe = i === 0 || i === 4 ? 2 * (0.5 - 0.5 * Math.cos(t * 0.9 + i)) * smooth(0.95, 1, a) * (1 - smooth(0, 0.2, b)) : 0;
    rack(o, sc, i === 2 ? units : 4 - breathe, rackIn(i) * dim, sc > 0.55 * fit);
  });

  // site names, once the stacks have landed
  const named = smooth(0.8, 1, b);
  if (named > 0.01 && R > 70) {
    ctx.font = "11px ui-sans-serif, system-ui, sans-serif";
    ctx.textAlign = "center";
    SITES.forEach(([la, lo], i) => {
      const q = sph(la, lo);
      ctx.fillStyle = `rgb(${i === 1 && down > 0.5 ? "115 115 115" : "212 212 212"} / ${named})`;
      ctx.fillText(i === 1 && down > 0.5 ? "Site B · offline" : `Site ${"ABC"[i]}`, q[0], q[1] + 20 * (R / rBig) + 4);
    });
    ctx.font = "13px ui-sans-serif, system-ui, sans-serif";
  }

  // ---- the words for each step ----
  const say = (text: string, at: P, a: number) => words(ctx, text, at[0], at[1], "center", a);
  const one = 1 - smooth(0, 0.3, a);
  say("One server, on-premise", iso(0, 0, 62), one);
  say("Your data stays inside this line", iso(-62, 172, 0), one);
  const many = smooth(0.85, 1, a) * (1 - smooth(0, 0.2, b));
  say("More servers, side by side", iso(0, -30, 120), many);
  say("Load balancer", iso(0, 150, 8), many);
  say(down > 0.5 ? "One site down. The other two carry it." : "Three sites, one platform", [w / 2, h / 2 - rBig - 26], smooth(0.8, 1, b));
};

// ---- the operations console: the real thing the story lands on ----

const Tick = () => (
  <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 6.4l2.3 2.3 4.7-5" />
  </svg>
);
const ease = "cubic-bezier(0.16, 1, 0.3, 1)";
const part = { opacity: "var(--in, 0)" } as const; // every part of the console except the map

export function OpsConsole({ k }: { k: number }) {
  const back = smooth(0.5, 0.68, k); // site B coming back
  const share = [(1 + (1 - back) / 2) / 3, back / 3, (1 + (1 - back) / 2) / 3];
  const healthy = back >= 1;
  const rolled = k > 0.86;
  const toast = rolled ? ["Deployed from git", "rolled out · zero downtime"] : back > 0.6 ? ["Site B rejoined", "traffic rebalanced"] : ["Failover complete", "no action needed"];
  const card = "rounded-lg border border-neutral-800 bg-neutral-900 p-2.5";
  return (
    <figure data-console className="relative w-[94%] max-w-[620px] text-[11px] text-neutral-300">
      <div className="absolute inset-0 rounded-xl border border-neutral-800" style={part} />
      <div className="relative flex h-8 items-center gap-2 border-b border-neutral-800 px-3" style={part}>
        <span className="text-neutral-100">Production</span>
        <span className="rounded-full border border-neutral-800 px-2 py-0.5 text-neutral-400">Kubernetes</span>
        <span className="rounded-full border border-neutral-800 px-2 py-0.5 text-neutral-400">On-premise</span>
        <span className={`ml-auto flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 ${healthy ? "bg-blue-500/15 text-blue-200" : "bg-neutral-800 text-neutral-300"}`}>
          {healthy && <Tick />}
          {healthy ? "All systems operational" : "Self-healing · 2 of 3 sites"}
        </span>
      </div>
      <div className="relative grid grid-cols-[1.3fr_1fr] gap-2.5 p-2.5">
        {/* the map: empty here on purpose. the canvas draws the live diagram exactly inside it */}
        <div data-map className="aspect-[5/4] rounded-lg" />
        <div aria-hidden className="pointer-events-none absolute left-2.5 top-2.5 aspect-[5/4] w-[calc((100%-1.875rem)*1.3/2.3)] rounded-lg border border-neutral-800" style={part} />
        <div className="flex flex-col gap-2.5" style={part}>
          <div className={card}>
            <p className="text-neutral-400">Load balancing</p>
            {share.map((s, i) => (
              <p key={i} className="mt-1.5 flex items-center gap-2">
                <span className="w-9 shrink-0">Site {"ABC"[i]}</span>
                <span className="h-1.5 flex-1 rounded-full bg-neutral-800">
                  <span className="block h-full rounded-full bg-blue-500" style={{ width: `${s * 200}%` }} />
                </span>
                <span className="w-7 shrink-0 text-right tabular-nums text-neutral-400">{Math.round(s * 100)}%</span>
              </p>
            ))}
          </div>
          <div className={card}>
            <p className="text-neutral-400">Database · high availability</p>
            <p className="mt-1.5 flex items-center justify-between">
              Primary <span className="rounded-full bg-blue-500/15 px-2 py-0.5 text-blue-200">Site C</span>
            </p>
            <p className="mt-1 flex items-center justify-between">
              Replicas <span className="text-neutral-400">{healthy ? "A, B · in sync" : "A · B catching up"}</span>
            </p>
          </div>
          <div className={card}>
            <p className="flex items-center justify-between">
              <span className="text-neutral-400">On-premise AI</span>
              <span className="flex h-3 items-end gap-0.5" aria-hidden>
                {[0.5, 0.9, 0.6, 1, 0.7].map((v, i) => (
                  <span key={i} className="w-0.5 rounded-full bg-blue-500" style={{ height: `${(0.4 + 0.6 * Math.abs(Math.sin(k * 14 + i))) * v * 100}%` }} />
                ))}
              </span>
            </p>
            <p className="mt-1.5">Open model, served on in-house GPUs</p>
          </div>
        </div>
      </div>
      <div
        key={toast[0]}
        role="status"
        className="absolute inset-x-0 top-full mx-auto mt-3 flex w-fit items-center gap-2 rounded-xl border border-neutral-700 bg-neutral-800 py-2 pl-2 pr-3 shadow-[0_8px_24px_rgb(0_0_0/0.45)] motion-reduce:animate-none"
        style={{ ...part, animation: `v2-toast 0.4s ${ease}` }}
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-white">
          <Tick />
        </span>
        <span className="leading-tight">
          <span className="block text-neutral-100">{toast[0]}</span>
          <span className="block text-[10px] text-neutral-400">{toast[1]}</span>
        </span>
      </div>
    </figure>
  );
}
