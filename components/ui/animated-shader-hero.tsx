"use client";

import React, { useEffect, useRef } from "react";

export interface HeroProps {
  trustBadge?: {
    text: string;
    icons?: string[];
  };
  headline: {
    line1: string;
    line2: string;
  };
  subtitle: string;
  buttons?: {
    primary?: {
      text: string;
      onClick?: () => void;
    };
    secondary?: {
      text: string;
      onClick?: () => void;
    };
  };
  className?: string;
}

// Tuned emerald/obsidian/gold shader optimized for smooth 60fps on mobile & desktop GPUs.
const EMERALD_SHADER_SOURCE = `#version 300 es
precision mediump float;
out vec4 O;
uniform vec2 resolution;
uniform float time;
#define FC gl_FragCoord.xy
#define T time
#define R resolution
#define MN min(R.x,R.y)

float rnd(vec2 p) {
  p = fract(p * vec2(12.9898, 78.233));
  p += dot(p, p + 34.56);
  return fract(p.x * p.y);
}

float noise(in vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = rnd(i);
  float b = rnd(i + vec2(1.0, 0.0));
  float c = rnd(i + vec2(0.0, 1.0));
  float d = rnd(i + 1.0);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float t = 0.0;
  float a = 0.55;
  mat2 m = mat2(1.0, -0.5, 0.2, 1.2);
  for (int i = 0; i < 3; i++) {
    t += a * noise(p);
    p *= 2.0 * m;
    a *= 0.5;
  }
  return t;
}

float clouds(vec2 p) {
  float d = 1.0;
  float t = 0.0;
  for (int i = 0; i < 2; i++) {
    float fi = float(i);
    float a = d * fbm(fi * 10.0 + p.x * 0.22 + 0.22 * (1.0 + fi) * p.y + d + fi * fi + p);
    t = mix(t, d, a);
    d = a;
    p *= 2.0 / (fi + 1.0);
  }
  return t;
}

void main(void) {
  vec2 uv = (FC - 0.5 * R) / max(MN, 1.0);
  vec2 st = uv * vec2(2.0, 1.0);
  vec3 col = vec3(0.0);

  float bg = clouds(vec2(st.x + T * 0.22, -st.y));
  uv *= 1.0 - 0.20 * (sin(T * 0.16) * 0.5 + 0.5);

  vec3 emeraldCore = vec3(0.06, 0.72, 0.48);
  vec3 jadeGlow = vec3(0.22, 0.94, 0.65);
  vec3 goldHint = vec3(0.83, 0.69, 0.22);
  vec3 cloudTint = vec3(bg * 0.04, bg * 0.28, bg * 0.17);

  for (int idx = 1; idx < 8; idx++) {
    float i = float(idx);
    uv += 0.11 * cos(i * vec2(0.1 + 0.01 * i, 0.8) + i * i + T * 0.26 + 0.1 * uv.x);
    vec2 p = uv;
    float d = length(p);
    vec3 tint = mix(emeraldCore, jadeGlow, 0.5 + 0.5 * sin(i * 0.9 + T * 0.2));
    tint = mix(tint, goldHint, 0.15 * (0.5 + 0.5 * cos(i * 1.7)));
    col += 0.0024 / max(d, 0.018) * tint;
    float b = noise(i + p + bg * 1.731);
    col += 0.0032 * b / max(length(max(p, vec2(b * p.x * 0.02, p.y))), 0.025) * mix(emeraldCore, jadeGlow, 0.65);
    col = mix(col, cloudTint, clamp(d * 0.92, 0.0, 1.0));
  }

  vec3 obsidian = vec3(0.027, 0.035, 0.031);
  col = mix(obsidian, col, 0.92);
  col = col / (1.0 + col * 0.30);
  O = vec4(col, 1.0);
}`;

class WebGLShaderRenderer {
  private canvas: HTMLCanvasElement;
  private gl: WebGL2RenderingContext;
  private program: WebGLProgram | null = null;
  private vs: WebGLShader | null = null;
  private fs: WebGLShader | null = null;
  private buffer: WebGLBuffer | null = null;
  private shaderSource: string;

  private resolutionLoc: WebGLUniformLocation | null = null;
  private timeLoc: WebGLUniformLocation | null = null;

  private vertexSrc = `#version 300 es
precision mediump float;
in vec4 position;
void main(){gl_Position=position;}`;

  private vertices = [-1, 1, -1, -1, 1, 1, 1, -1];

  constructor(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext, shaderSource: string) {
    this.canvas = canvas;
    this.gl = gl;
    this.shaderSource = shaderSource;
    this.gl.viewport(0, 0, canvas.width, canvas.height);
  }

  updateViewport() {
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  }

  private compile(shader: WebGLShader, source: string): boolean {
    const gl = this.gl;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.warn("Shader compilation error:", gl.getShaderInfoLog(shader));
      return false;
    }
    return true;
  }

  reset() {
    const gl = this.gl;
    if (this.buffer) {
      gl.deleteBuffer(this.buffer);
      this.buffer = null;
    }
    if (this.program && !gl.getProgramParameter(this.program, gl.DELETE_STATUS)) {
      if (this.vs) {
        gl.detachShader(this.program, this.vs);
        gl.deleteShader(this.vs);
      }
      if (this.fs) {
        gl.detachShader(this.program, this.fs);
        gl.deleteShader(this.fs);
      }
      gl.deleteProgram(this.program);
    }
    this.program = null;
    this.vs = null;
    this.fs = null;
  }

  setup(): boolean {
    const gl = this.gl;
    const vs = gl.createShader(gl.VERTEX_SHADER);
    const fs = gl.createShader(gl.FRAGMENT_SHADER);
    const program = gl.createProgram();
    if (!vs || !fs || !program) return false;

    if (!this.compile(vs, this.vertexSrc) || !this.compile(fs, this.shaderSource)) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteProgram(program);
      return false;
    }

    this.vs = vs;
    this.fs = fs;
    this.program = program;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn("Shader link error:", gl.getProgramInfoLog(program));
      return false;
    }
    return true;
  }

  init() {
    const gl = this.gl;
    const program = this.program;
    if (!program) return;

    this.buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);

    const position = gl.getAttribLocation(program, "position");
    if (position >= 0) {
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    }

    this.resolutionLoc = gl.getUniformLocation(program, "resolution");
    this.timeLoc = gl.getUniformLocation(program, "time");
  }

  render(now = 0) {
    const gl = this.gl;
    const program = this.program;
    if (!program || gl.getProgramParameter(program, gl.DELETE_STATUS)) return;

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);

    if (this.resolutionLoc) gl.uniform2f(this.resolutionLoc, this.canvas.width, this.canvas.height);
    if (this.timeLoc) gl.uniform1f(this.timeLoc, now * 1e-3);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
}

export function useShaderBackground(shaderSource: string = EMERALD_SHADER_SOURCE) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl2", {
      antialias: false,
      alpha: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const renderer = new WebGLShaderRenderer(canvas, gl, shaderSource);
    if (!renderer.setup()) return;
    renderer.init();

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lastWidth = 0;
    let lastHeight = 0;
    let lastTime = 4200;
    let isVisible = !document.hidden;

    const resize = (force = false) => {
      const parent = canvas.parentElement;
      const w = Math.max(1, parent ? parent.clientWidth : window.innerWidth);
      const h = Math.max(1, parent ? parent.clientHeight : window.innerHeight);

      // Ignore tiny mobile browser chrome jitters on height to avoid clearing WebGL buffer unnecessarily
      if (!force && Math.abs(w - lastWidth) < 2 && Math.abs(h - lastHeight) < 36) {
        return;
      }
      lastWidth = w;
      lastHeight = h;

      // Render atmospheric shader at an efficient internal scale and let CSS upscale smoothly
      const maxInternalWidth = 840;
      const baseScale = Math.min(0.65, maxInternalWidth / w);
      const targetW = Math.max(240, Math.round(w * baseScale));
      const targetH = Math.max(240, Math.round(h * baseScale));

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
        renderer.updateViewport();
        renderer.render(lastTime);
      }
    };

    const stopLoop = () => {
      if (animationFrameRef.current !== undefined) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = undefined;
      }
    };

    // Cap shader updates to ~30fps: silky smooth for slow cosmic clouds & halves GPU pressure alongside orbiting cards
    let lastFramePaint = 0;
    const loop = (now: number) => {
      if (!isVisible || reduced.matches) {
        animationFrameRef.current = undefined;
        return;
      }
      if (now - lastFramePaint >= 30) {
        lastFramePaint = now;
        lastTime = now;
        renderer.render(now);
      }
      animationFrameRef.current = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      stopLoop();
      if (reduced.matches) {
        renderer.render(lastTime);
      } else if (isVisible) {
        animationFrameRef.current = requestAnimationFrame(loop);
      }
    };

    const ro = new ResizeObserver(() => resize(false));
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const io = new IntersectionObserver((entries) => {
      const intersecting = entries[0]?.isIntersecting ?? true;
      isVisible = intersecting && !document.hidden;
      if (isVisible) startLoop();
      else stopLoop();
    });
    io.observe(canvas);

    const onVisibilityChange = () => {
      isVisible = !document.hidden;
      if (isVisible) startLoop();
      else stopLoop();
    };

    const onReducedChange = () => startLoop();
    const onResize = () => resize(true);

    resize(true);
    startLoop();

    reduced.addEventListener("change", onReducedChange);
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("resize", onResize);

    return () => {
      stopLoop();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reduced.removeEventListener("change", onReducedChange);
      ro.disconnect();
      io.disconnect();
      renderer.reset();
    };
  }, [shaderSource]);

  return canvasRef;
}

export function AnimatedShaderBackground({ className = "" }: { className?: string }) {
  const canvasRef = useShaderBackground(EMERALD_SHADER_SOURCE);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 block h-full w-full ${className}`}
      style={{
        background: "#070908",
        transform: "translateZ(0)",
        contain: "strict",
      }}
    />
  );
}

const Hero: React.FC<HeroProps> = ({
  trustBadge,
  headline,
  subtitle,
  buttons,
  className = "",
}) => {
  const canvasRef = useShaderBackground(EMERALD_SHADER_SOURCE);

  return (
    <div className={`relative h-screen w-full overflow-hidden bg-[#070908] ${className}`}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full touch-none"
        style={{ background: "#070908" }}
      />

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-[#F4F1EA]">
        {trustBadge && (
          <div className="mb-8">
            <div className="flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-500/10 px-6 py-3 text-sm">
              {trustBadge.icons && (
                <div className="flex">
                  {trustBadge.icons.map((icon, index) => (
                    <span key={index} className="text-emerald-300">
                      {icon}
                    </span>
                  ))}
                </div>
              )}
              <span className="text-[#DCE2DD]">{trustBadge.text}</span>
            </div>
          </div>
        )}

        <div className="mx-auto max-w-5xl space-y-6 px-4 text-center">
          <div className="space-y-2">
            <h1 className="bg-gradient-to-r from-[#F4F1EA] via-emerald-300 to-[#D4AF37] bg-clip-text text-5xl font-bold text-transparent md:text-7xl lg:text-8xl">
              {headline.line1}
            </h1>
            <h1 className="bg-gradient-to-r from-emerald-300 via-emerald-200 to-[#F4F1EA] bg-clip-text text-5xl font-bold text-transparent md:text-7xl lg:text-8xl">
              {headline.line2}
            </h1>
          </div>

          <div className="mx-auto max-w-3xl">
            <p className="text-lg font-light leading-relaxed text-[#DCE2DD]/90 md:text-xl lg:text-2xl">
              {subtitle}
            </p>
          </div>

          {buttons && (
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              {buttons.primary && (
                <button
                  type="button"
                  onClick={buttons.primary.onClick}
                  className="rounded-full border border-emerald-400/60 bg-emerald-950/80 px-8 py-4 text-lg font-semibold text-[#F4F1EA] transition-transform duration-300 hover:scale-105 hover:border-emerald-300"
                >
                  {buttons.primary.text}
                </button>
              )}
              {buttons.secondary && (
                <button
                  type="button"
                  onClick={buttons.secondary.onClick}
                  className="rounded-full border border-emerald-300/30 bg-emerald-500/10 px-8 py-4 text-lg font-semibold text-[#F4F1EA] transition-transform duration-300 hover:scale-105 hover:border-emerald-300/50 hover:bg-emerald-500/20"
                >
                  {buttons.secondary.text}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Hero;
