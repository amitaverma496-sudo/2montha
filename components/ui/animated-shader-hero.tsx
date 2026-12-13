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

// Layered 3D emerald aroma & lurking mist shader (domain-warped FBM, tuned for 60fps).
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
  float a = 0.52;
  mat2 m = mat2(1.0, -0.45, 0.25, 1.15);
  for (int i = 0; i < 3; i++) {
    t += a * noise(p);
    p *= 2.02 * m;
    a *= 0.5;
  }
  return t;
}

void main(void) {
  vec2 uv = (FC - 0.5 * R) / max(MN, 1.0);
  vec2 p = uv * 1.45;
  float t = T * 0.22;

  // Domain-warped 3D aroma & billowing emerald mist layers
  vec2 q = vec2(
    fbm(p + vec2(t * 0.45, -t * 0.28)),
    fbm(p + vec2(5.2, 1.3) + vec2(-t * 0.32, t * 0.24))
  );

  vec2 warp = p + 1.85 * q + vec2(1.7, 9.2) + vec2(0.18 * t, -0.26 * t);
  float mist = fbm(warp);
  float wisp = fbm(warp * 1.45 - vec2(0.0, t * 0.55) + 0.65 * q);

  // Shape volumetric mist ridges and deep lurking depth
  float body = smoothstep(0.22, 0.88, mist);
  float crest = smoothstep(0.46, 0.96, mist * 0.62 + wisp * 0.48);
  float swirl = clamp(length(q) * 0.62, 0.0, 1.0);

  vec3 obsidian = vec3(0.027, 0.035, 0.031);
  vec3 deepJade = vec3(0.024, 0.26, 0.18);
  vec3 emeraldMist = vec3(0.06, 0.68, 0.46);
  vec3 brightAroma = vec3(0.22, 0.92, 0.63);
  vec3 goldWhisper = vec3(0.83, 0.69, 0.22);

  vec3 col = obsidian;
  col = mix(col, deepJade, body * 0.82);
  col = mix(col, emeraldMist, smoothstep(0.28, 0.85, swirl * 0.55 + body * 0.55) * 0.72);
  col += brightAroma * (crest * crest * 0.42);
  col += goldWhisper * (pow(crest, 3.0) * 0.14);

  // Subtle breathing depth vignette so mist lurks gracefully around the frame and behind text
  float radial = length(uv * vec2(0.85, 1.05));
  float breathe = 0.92 + 0.08 * sin(T * 0.35);
  col *= mix(1.06, 0.52, smoothstep(0.25, 1.25, radial)) * breathe;
  col = max(col, obsidian);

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
