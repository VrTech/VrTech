"use client";

// The /v2 hero: the same V with a window into a grid, drawn with OGL instead of three.js.
// The V is 5 triangles, so its shape is inlined (from public/models/V.glb) and nothing is downloaded.
import { Box, Camera, Geometry, Mesh, Plane, Program, Renderer, Sphere, Transform } from "ogl";
import { useEffect, useRef } from "react";
import { useBreakpoint } from "@/hooks/tailwind";
import { v2Copy } from "./v2copy";

const V_POS = new Float32Array([
  1.0453, 0, -1, 1.0453, -0.7398, -1, 0.005, 0, 1.7699, 0.005, -0.7398, 1.7699,
  -0.1076, 0, 1, -0.8538, 0, -1, -0.8538, 0, -1, 0.6386, 0, -1, 0.6386, 0, -1,
  -0.8538, -0.7398, -1, 0.6386, -0.7398, -1,
]);
const V_IDX = new Uint16Array([1, 0, 2, 1, 2, 3, 4, 8, 6, 5, 7, 10, 5, 10, 9]);

export const vertex = `
attribute vec3 position;
attribute vec2 uv;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

export const solid = `
precision highp float;
uniform vec3 color;
void main() { gl_FragColor = vec4(color, 1.0); }`;

// same maths as components/shader/GridShaderMaterial.ts
export const grid = `
precision highp float;
varying vec2 vUv;
uniform float time;
void main() {
  vec2 st = vUv * 16.5 - 1.0;
  vec2 g = fract(st * 5.0);
  vec2 pulse = max(0.041 * sin(vUv * 10.0 + time * 2.0), -0.01);
  float line = smoothstep(0.03, 0.02, abs(g.x - 0.5) - pulse.x)
             + smoothstep(0.03, 0.02, abs(g.y - 0.5) - pulse.y);
  gl_FragColor = vec4(vec3(line), 1.0);
}`;

// same maths as components/shader/MatrixShaderMaterial.ts
export const matrix = `
precision highp float;
varying vec2 vUv;
uniform float time;
float random(float x) { return fract(sin(x) * 43758.5453); }
float random(vec2 st) { return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453); }
float randomChar(vec2 outer, vec2 inner) {
  vec2 margin = 1.0 - vec2(0.6, 1.0);
  vec2 borders = step(margin, inner) * step(margin, 1.0 - inner);
  return step(0.5, random(outer * 2.0 + floor(inner))) * borders.x * borders.y;
}
void main() {
  vec2 st = vUv * 10.0;
  vec2 ipos = floor(st * 50.0) + vec2(1.0, 0.0);
  ipos += vec2(0.0, floor(time * 40.0 * random(ipos.x)));
  vec2 center = 0.5 - fract(st * 50.0);
  float glow = (1.0 - dot(center, center) * 3.0) * 2.0;
  float result = randomChar(ipos, fract(st * 50.0)) * random(ipos) * glow;
  gl_FragColor = vec4(vec3(1.5 * result), 1.0);
}`;

const D = Math.PI / 180;

export default function HeroLite() {
  const isDesktop = useBreakpoint("sm");
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const box = wrap.current;
    if (!el || !box) return;

    const renderer = new Renderer({
      canvas: el,
      alpha: true,
      antialias: true,
      stencil: true,
      dpr: Math.min(window.devicePixelRatio, 2),
    });
    const gl = renderer.gl;
    const camera = new Camera(gl, { fov: 25, near: 0.1, far: 1000 });

    const time = { value: 0 };
    // OGL keeps the mask (stencil) rule on each material; its types don't list the setters yet.
    // The V marks its pixels with 1; everything inside draws only where that mark is.
    const masked = (p: Program, func: number, pass: number) => {
      (p as any).setStencilFunc(func, 1, 0xff);
      (p as any).setStencilOp(gl.KEEP, gl.KEEP, pass);
      return p;
    };
    const program = (fragment: string, extra = {}) =>
      masked(new Program(gl, { vertex, fragment, uniforms: { time, ...extra } }), gl.EQUAL, gl.KEEP);

    // root floats, group holds the V's angle, vNode slides sideways with the scroll
    const root = new Transform();
    const group = new Transform();
    group.rotation.order = "XYZ";
    group.setParent(root);
    const vNode = new Transform();
    vNode.setParent(group);

    const v = new Mesh(gl, {
      geometry: new Geometry(gl, {
        position: { size: 3, data: V_POS },
        uv: { size: 2, data: new Float32Array(22) },
        index: { data: V_IDX },
      }),
      program: masked(
        new Program(gl, {
          vertex,
          fragment: solid,
          uniforms: { color: { value: [0, 0, 0] } },
          cullFace: false,
          depthTest: false,
          depthWrite: false,
        }),
        gl.ALWAYS,
        gl.REPLACE
      ),
    });
    v.setParent(vNode);

    // what you see through the V
    const inside = new Transform();
    inside.setParent(vNode);
    const plane = new Mesh(gl, {
      geometry: new Plane(gl, { width: 5, height: 5 }),
      program: program(grid),
    });
    plane.rotation.order = "XYZ";
    plane.rotation.x = 90 * D;
    plane.rotation.y = 180 * D;
    const sphere = new Mesh(gl, {
      geometry: new Sphere(gl, { radius: 2.5, widthSegments: 64, heightSegments: 64 }),
      program: program(matrix),
    });
    sphere.rotation.y = 45 * D;
    const cube = new Mesh(gl, {
      geometry: new Box(gl, { width: 3.5, height: 3.5, depth: 3.5 }),
      program: program(solid, { color: { value: [0.88, 0.88, 0.88] } }),
    });
    [plane, sphere, cube].forEach((m) => m.setParent(inside));

    // OGL writes pixel sizes onto the canvas, so measure the page, not the canvas
    const resize = () => {
      const w = box.clientWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h);
      camera.perspective({ aspect: w / h });
    };
    const ro = new ResizeObserver(resize);
    ro.observe(box);
    window.addEventListener("resize", resize);
    resize();

    let px = 0;
    let py = 0;
    const onMove = (e: PointerEvent) => {
      px = (e.clientX / window.innerWidth) * 2 - 1;
      py = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const frame = (now: number) => {
      const t = still ? 0 : now / 1000;
      // how far through the 3-screen hero the page has scrolled, 0 to 1
      const s = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 2)));
      const offset = 1 - s;
      // the homepage's angle maths, kept as is so the V sits at the same angle
      const x = D * (105 + py * 200);
      const z = D * (40 + px * 200);
      group.rotation.x = D * (x + 120);
      group.rotation.y = D * (x + z);
      group.rotation.z = D * (z + 35);
      root.rotation.x = Math.cos(t / 4) / 16;
      root.rotation.y = Math.sin(t / 4) / 16;
      root.rotation.z = Math.sin(t / 4) / 40;
      root.position.y = (Math.sin(t / 4) / 10) * 1.2;
      vNode.position.x = offset * 0.5;
      plane.position.set(D * x * 2, 0, D * z * 2);
      sphere.position.set(D * x * 10, (offset - 0.4) * 5, D * z * 10 + Math.sin(t) * 0.2 + (offset - 0.4) * 5);
      cube.position.set(0, (offset - 0.1) * 5, (offset - 0.1) * 5);
      camera.position.z = 10 * (s + 0.2);
      time.value = t;

      // 1) draw the V in black, marking its pixels  2) draw the inside only on those pixels
      v.visible = true;
      inside.visible = false;
      renderer.render({ scene: root, camera, frustumCull: false });
      v.visible = false;
      inside.visible = true;
      renderer.render({ scene: root, camera, frustumCull: false, clear: false });

      raf = requestAnimationFrame(frame);
    };

    // only draw while the hero is on screen
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(frame);
    });
    io.observe(box);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const slide = (top: string, wide: string) =>
    `absolute ${top} ${isDesktop ? `left-[35%] ${wide} p-4` : "left-[50%] w-full p-10"} flex flex-col gap-4`;
  const title = {
    fontSize: isDesktop ? "4em" : "2em",
    fontWeight: 200,
    lineHeight: 1,
  };
  const centre = { transform: "translate3d(-50%,-50%,0)" };

  return (
    <div ref={wrap} className="relative w-full h-[300vh] z-[-1]">
      <canvas
        ref={canvas}
        aria-hidden
        style={{ position: "sticky", top: 0, height: "100vh", width: "100%", display: "block" }}
      />
      <div className={`absolute inset-0 ${isDesktop ? "" : "bg-neutral-950/75"}`}>
        <div className={slide("top-[50vh]", "max-w-[25rem]")} style={centre}>
          <span style={title}>{v2Copy.heroTitle}</span>
          <span>{v2Copy.heroBody}</span>
        </div>
        <div className={slide("top-[150vh]", "max-w-[36rem]")} style={centre}>
          <span style={{ ...title, whiteSpace: "pre-line" }}>{v2Copy.hero2Title}</span>
          <span className={isDesktop ? "max-w-[24rem]" : ""}>{v2Copy.hero2Body}</span>
        </div>
        <div
          className="absolute top-[250vh] flex flex-col gap-4 leading-[0.8] max-w-[25rem]"
          style={{ ...centre, left: isDesktop ? "35%" : "50%" }}
        >
          <span className="text-[2em]">Introducing</span>
          <span className="font-bold text-[7em]">Neil</span>
        </div>
      </div>
    </div>
  );
}
