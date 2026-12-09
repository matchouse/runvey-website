"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { ShaderMount, getShaderColorFromString, type PaperShaderElement } from "@paper-design/shaders-react";

/* Hero background: the flowing halftone dot cloud from Bloc's Help Centre
   (bloc/components/help/hero-dots.tsx, documented in bloc/ai/HERO_DOTS_EFFECT.md),
   brought over in white and a light grey-blue so the dark panel keeps its own
   colour.

   Paper Shaders' ShaderMount runs our own WebGL2 fragment shader; the library
   looks after the canvas, sizing, pixel density and the animation clock. The
   shader builds a slowly flowing cloud from domain-warped noise stretched into
   soft diagonal streaks, keeps it to the top corner(s), and draws it as round
   dots on a 4px grid tilted 30°, over a faint haze.

   Rules carried over (do not break):
     - u_time / u_resolution / u_pixelRatio are mediump: Paper's vertex shader
       declares them mediump and Mac browsers refuse to link on a mismatch.
     - Premultiplied alpha out, with premultipliedAlpha: true, or edges fringe.
     - Reduced motion → speed 0 (a still frame, not nothing).
     - Error boundary: a device that can't run it shows the plain panel. */

const FRAGMENT = /* glsl */ `#version 300 es
precision highp float;

// Shared with Paper Shaders' vertex shader, which uses mediump: precisions must match
uniform mediump float u_time;
uniform mediump vec2 u_resolution;
uniform mediump float u_pixelRatio;
uniform vec4 u_colorA;
uniform vec4 u_colorB;
uniform float u_cell;
uniform float u_angle;
uniform float u_strength;
uniform vec2 u_regionCentre; // where the cloud sits (uv 0..1, y down)
uniform vec2 u_regionSpread; // how far it spreads
uniform float u_mirror;       // 1 = mirror left/right, a cloud in both top corners

out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 4; i++) {
    v += amp * noise(p);
    p = p * 2.02 + vec2(3.1, 1.7);
    amp *= 0.5;
  }
  return v;
}

// Flowing cloud value (0..1) at a point in CSS pixels
float cloud(vec2 px, float t) {
  vec2 p = px / 260.0;
  // Stretch along a shallow diagonal so the cloud forms streaks
  float s = sin(0.38), c = cos(0.38);
  vec2 q = mat2(c, -s, s, c) * p;
  q.y *= 2.4;
  vec2 warp = vec2(
    fbm(q * 0.9 + vec2(0.0, t * 0.035)),
    fbm(q * 0.9 + vec2(4.7, -t * 0.03))
  );
  float f = fbm(q * 1.1 + 1.8 * warp + vec2(t * 0.025, 0.0));
  return smoothstep(0.28, 0.72, f);
}

// Where the cloud lives (uv: 0..1, y down)
float region(vec2 uv) {
  if (u_mirror > 0.5) uv.x = 0.5 + abs(uv.x - 0.5);
  vec2 d = (uv - u_regionCentre) / u_regionSpread;
  // A long, eased falloff so the cloud washes out gradually toward the left
  // and bottom instead of ending at a visible rim.
  float m = 1.0 - smoothstep(0.0, 1.12, length(d));
  // No right-edge fade (Bloc has one to stop at its page padding): the hero is
  // full-bleed, so the cloud runs to the screen edge.
  return m * m * (3.0 - 2.0 * m);
}

void main() {
  float pr = max(u_pixelRatio, 1.0);
  vec2 size = u_resolution / pr;
  // CSS pixels, origin top left
  vec2 px = vec2(gl_FragCoord.x, u_resolution.y - gl_FragCoord.y) / pr;
  float t = u_time;

  // Halftone grid tilted by u_angle
  float s = sin(u_angle), c = cos(u_angle);
  mat2 rot = mat2(c, -s, s, c);
  vec2 g = rot * px;
  vec2 centreG = (floor(g / u_cell) + 0.5) * u_cell;
  vec2 centre = transpose(rot) * centreG;

  // The cloud is the expensive part (three 4-octave fbm calls), so it is
  // computed once per pixel at its dot's centre, and skipped entirely where
  // the region mask is zero (most of the left and bottom of the panel).
  float regCentre = region(centre / size);
  float cloudCentre = regCentre > 0.002 ? cloud(centre, t) : 0.0;
  float a = regCentre * (0.22 + 0.78 * cloudCentre);
  float radius = u_cell * 0.5 * sqrt(clamp(a * 1.35, 0.0, 0.92));
  float aa = 0.6 / pr + 0.35;
  float dotMask = 1.0 - smoothstep(radius - aa, radius + aa, length(g - centreG));

  // Toward the edge the dots both shrink (radius above) and dim over a wide
  // range, so the pattern dissolves instead of stopping at a threshold.
  float dotAlpha = dotMask * clamp(0.22 + a * 0.8, 0.0, 0.82) * smoothstep(0.0, 0.4, a);
  // Faint haze under the dots so the cloud reads as one soft shape
  // The haze reuses the dot's cloud value: the cloud changes over ~260px, so
  // within one 4px cell the difference is invisible. Only the cheap region
  // mask is evaluated per pixel, which keeps the haze edge smooth.
  // It follows the cloud only loosely and fades faster than the dots: at full
  // cloud contrast its dim edges formed flat blobs with visible rims.
  float regPx = region(px / size);
  float haze = regPx * regPx * (0.4 + 0.6 * cloudCentre) * 0.2;
  float alpha = clamp(max(dotAlpha, haze) * u_strength, 0.0, 1.0);

  // Colour A blending into colour B across the cloud
  float tone = smoothstep(0.25, 0.85, noise(px / 340.0 + vec2(t * 0.02, 7.0)));
  vec3 colour = mix(u_colorA.rgb, u_colorB.rgb, tone);

  // Half-step noise breaks up 8-bit banding in the near-black falloff, which
  // otherwise shows as contour lines on the dark panel.
  float dither = (hash(gl_FragCoord.xy + fract(t) * 17.0) - 0.5) / 255.0;
  alpha = clamp(alpha + dither * step(0.001, alpha), 0.0, 1.0);

  fragColor = vec4(colour * alpha, alpha);
}
`;

class ShaderBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/* Frame rate cap. Paper redraws on every display refresh (60, 120 or 144Hz)
   when speed is set; the drift is slow enough that 30fps looks the same. So
   the shader is mounted at speed 0 and this loop steps its clock 30 times a
   second, each setFrame drawing one frame. It runs only while the panel is on
   screen; requestAnimationFrame already stops in background tabs. */
const FPS = 30;

function useThrottledClock(running: boolean) {
  const shader = useRef<PaperShaderElement>(null);
  const clock = useRef(0);
  useEffect(() => {
    if (!running) return;
    const step = 1000 / FPS;
    let raf = 0;
    let last = performance.now();
    let due = 0;
    const tick = (now: number) => {
      const dt = Math.min(now - last, 100); // no jump after a stall
      last = now;
      clock.current += dt;
      due += dt;
      // 2ms slack: at 60Hz the step lands exactly on every second refresh,
      // and timer jitter would otherwise skip a frame now and then.
      if (due >= step - 2) {
        due = Math.max(0, due - step);
        shader.current?.paperShaderMount?.setFrame(clock.current);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running]);
  return shader;
}

export function HeroDots({ className, still }: { className?: string; still: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(true);
  useEffect(() => {
    const el = box.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry?.isIntersecting ?? true));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const shader = useThrottledClock(!still && onScreen);

  return (
    <div ref={box} aria-hidden="true" className={className}>
      <ShaderBoundary>
        <ShaderMount
          ref={shader}
          fragmentShader={FRAGMENT}
          uniforms={{
            u_colorA: getShaderColorFromString("#ffffff"),
            u_colorB: getShaderColorFromString("#c3cad8"),
            u_cell: 4,
            u_angle: (30 * Math.PI) / 180,
            u_strength: 0.6,
            u_regionCentre: [0.8, -0.15],
            u_regionSpread: [0.72, 1.35],
            u_mirror: 0,
          }}
          speed={0}
          // Render at the screen's own density (Paper's default forces 2x, which
          // is 4x the pixels on a 1x monitor for edges nobody can see). Retina
          // screens still get 2x because their devicePixelRatio is 2.
          minPixelRatio={1}
          webGlContextAttributes={{ alpha: true, premultipliedAlpha: true }}
          style={{ position: "absolute", inset: 0 }}
        />
      </ShaderBoundary>
    </div>
  );
}
