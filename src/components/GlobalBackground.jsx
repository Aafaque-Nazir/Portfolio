import React, { useEffect, useRef } from "react";

/**
 * 60fps Liquid Obsidian & Molten Gold WebGL Fragment Shader
 * Smoothly flows continuously while visible and warps organically around pointer movement.
 * Falls back to a reactive 2D gradient canvas if WebGL is unavailable.
 */
const GlobalBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animationFrameId = null;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    const mouse = { x: 0.68, y: 0.42, tx: 0.68, ty: 0.42 };

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, 1.0 - (e.clientY - rect.top) / rect.height));
      mouse.tx = nx;
      mouse.ty = ny;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    let gl = null;
    try {
      gl = canvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        powerPreference: "high-performance",
      });
    } catch {
      gl = null;
    }

    let program = null;
    let uTime = null;
    let uRes = null;
    let uMouse = null;
    let ctx2d = !gl ? canvas.getContext("2d", { alpha: false }) : null;

    if (gl) {
      const vsSource = `
        attribute vec2 a_pos;
        void main() {
          gl_Position = vec4(a_pos, 0.0, 1.0);
        }
      `;
      const fsSource = `
        precision mediump float;
        uniform float u_time;
        uniform vec2 u_res;
        uniform vec2 u_mouse;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash(i);
          float b = hash(i + vec2(1.0, 0.0));
          float c = hash(i + vec2(0.0, 1.0));
          float d = hash(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }

        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          for (int i = 0; i < 4; i++) {
            v += a * noise(p);
            p = p * 2.04 + vec2(1.3, 0.7);
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec2 uv = gl_FragCoord.xy / u_res;
          float aspect = u_res.x / max(u_res.y, 1.0);
          vec2 p = uv * 2.15 - 1.075;
          p.x *= aspect;

          vec2 m = (u_mouse * 2.0 - 1.0);
          m.x *= aspect;

          // Smooth liquid pull around cursor (zero center singularity)
          vec2 toMouse = p - m;
          float mDist = length(toMouse);
          float mouseGlow = exp(-mDist * 1.65);
          p -= toMouse * mouseGlow * 0.52;

          float t = u_time;

          vec2 q = vec2(
            fbm(p + vec2(t * 0.22, t * 0.34) + m * 0.28),
            fbm(p + vec2(5.2, 1.3) - vec2(t * 0.28, t * 0.16))
          );
          vec2 r = vec2(
            fbm(p + 3.1 * q + vec2(1.7, 9.2) + 0.24 * t),
            fbm(p + 2.9 * q + vec2(8.3, 2.8) - 0.19 * t)
          );
          float f = fbm(p + 2.35 * r);

          // Deep obsidian void -> liquid slate mercury -> molten copper & gold silk ribbons
          vec3 voidCol = vec3(0.018, 0.022, 0.032);
          vec3 mercury = vec3(0.12, 0.145, 0.205);
          vec3 copper = vec3(0.72, 0.31, 0.10);
          vec3 gold = vec3(0.99, 0.70, 0.18);

          vec3 col = mix(voidCol, mercury, smoothstep(0.22, 0.74, f));
          float ribbon = smoothstep(0.52, 0.86, f + mouseGlow * 0.36);
          col = mix(col, copper, ribbon * 0.62);
          col += gold * pow(max(0.0, f + mouseGlow * 0.44 - 0.42), 2.25) * 1.42;

          float edgeFade = smoothstep(1.38, 0.2, length(uv - vec2(0.52, 0.48)));
          col *= mix(0.68, 1.06, edgeFade);

          gl_FragColor = vec4(col, 1.0);
        }
      `;

      const compileShader = (type, src) => {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader);
          return null;
        }
        return shader;
      };

      const vs = compileShader(gl.VERTEX_SHADER, vsSource);
      const fs = compileShader(gl.FRAGMENT_SHADER, fsSource);

      if (vs && fs) {
        program = gl.createProgram();
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);

        if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
          gl.useProgram(program);
          const buffer = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
          gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
            gl.STATIC_DRAW
          );
          const posLoc = gl.getAttribLocation(program, "a_pos");
          gl.enableVertexAttribArray(posLoc);
          gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

          uTime = gl.getUniformLocation(program, "u_time");
          uRes = gl.getUniformLocation(program, "u_res");
          uMouse = gl.getUniformLocation(program, "u_mouse");
        } else {
          program = null;
        }
      }
    }

    const resize = () => {
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : window.innerWidth;
      const h = parent ? parent.clientHeight : window.innerHeight;
      const isMobile = window.innerWidth < 768;
      const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      if (gl) {
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
    };
    resize();

    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    };
    window.addEventListener("resize", handleResize, { passive: true });

    const startTime = performance.now();
    // Gentle drift even when OS reduced-motion is toggled so ambient liquid remains alive
    const timeScale = prefersReducedMotion ? 0.45 : 1.0;

    const drawFrame = (now) => {
      mouse.x += (mouse.tx - mouse.x) * 0.1;
      mouse.y += (mouse.ty - mouse.y) * 0.1;
      const elapsed = ((now - startTime) / 1000) * timeScale;

      if (gl && program) {
        gl.uniform1f(uTime, elapsed);
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform2f(uMouse, mouse.x, mouse.y);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } else if (ctx2d) {
        const w = canvas.width;
        const h = canvas.height;
        ctx2d.fillStyle = "#050608";
        ctx2d.fillRect(0, 0, w, h);

        const gx = mouse.x * w + Math.sin(elapsed * 0.8) * w * 0.08;
        const gy = (1 - mouse.y) * h + Math.cos(elapsed * 0.6) * h * 0.08;
        const grad = ctx2d.createRadialGradient(gx, gy, 10, gx, gy, Math.max(w, h) * 0.6);
        grad.addColorStop(0, "rgba(245, 158, 11, 0.34)");
        grad.addColorStop(0.45, "rgba(30, 41, 59, 0.26)");
        grad.addColorStop(1, "rgba(5, 6, 8, 0)");
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);
      }
    };

    const tick = (now) => {
      if (!isVisible || !isTabVisible) {
        animationFrameId = null;
        return;
      }
      drawFrame(now);
      animationFrameId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (animationFrameId !== null) return;
      if (isVisible && isTabVisible) {
        animationFrameId = requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.boundingClientRect.height === 0) return;
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else if (animationFrameId !== null) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const handleVisibility = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible && isVisible) {
        startLoop();
      } else if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    drawFrame(performance.now());
    startLoop();

    return () => {
      clearTimeout(resizeTimer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full z-0 pointer-events-none"
    />
  );
};

export default GlobalBackground;
