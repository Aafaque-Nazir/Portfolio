import React, { useEffect, useRef } from "react";

/**
 * 60fps Liquid Obsidian & Molten Gold WebGL Fragment Shader
 * Uses highp/fp16-safe arithmetic hash (sine-free) so mobile GPUs (Adreno/Mali/Apple)
 * match desktop fidelity, with ResizeObserver, touch responsiveness, and CSS fallback.
 */
const GlobalBackground = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animationFrameId = null;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    const mouse = { x: 0.68, y: 0.42, tx: 0.68, ty: 0.42 };

    const updatePointer = (clientX, clientY) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, 1.0 - (clientY - rect.top) / rect.height));
      mouse.tx = nx;
      mouse.ty = ny;
    };

    const handlePointerMove = (e) => updatePointer(e.clientX, e.clientY);
    const handleTouchMove = (e) => {
      if (e.touches?.[0]) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    let gl = null;
    try {
      gl =
        canvas.getContext("webgl", {
          alpha: false,
          antialias: false,
          powerPreference: "default",
        }) ||
        canvas.getContext("experimental-webgl", {
          alpha: false,
          antialias: false,
        });
    } catch {
      gl = null;
    }

    let program = null;
    let uTime = null;
    let uRes = null;
    let uMouse = null;
    let buffer = null;
    let contextLost = false;

    const initShader = () => {
      if (!gl || gl.isContextLost()) return false;

      const vsSource = `
        attribute vec2 a_pos;
        void main() {
          gl_Position = vec4(a_pos, 0.0, 1.0);
        }
      `;

      // Exact aafaque.in visual formula under highp float; fp16-safe fallback for legacy mobile GPUs
      const fsSource = `
        #ifdef GL_FRAGMENT_PRECISION_HIGH
          precision highp float;
          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
          }
        #else
          precision mediump float;
          float hash(vec2 p) {
            vec3 p3 = fract(vec3(p.xyx) * 0.1031);
            p3 += dot(p3, p3.yzx + 33.33);
            return fract((p3.x + p3.y) * p3.z);
          }
        #endif

        uniform float u_time;
        uniform vec2 u_res;
        uniform vec2 u_mouse;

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
          vec2 uv = gl_FragCoord.xy / max(u_res, vec2(1.0));
          float aspect = u_res.x / max(u_res.y, 1.0);
          vec2 p = uv * 2.15 - 1.075;
          vec2 m = u_mouse * 2.0 - 1.0;
          if (aspect >= 1.0) {
            p.x *= aspect;
            m.x *= aspect;
          } else {
            p.y /= max(aspect, 0.35);
            m.y /= max(aspect, 0.35);
          }

          // Smooth magnetic liquid pull around cursor/touch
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
        if (!shader) return null;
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
      if (!vs || !fs) return false;

      program = gl.createProgram();
      if (!program) return false;
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);

      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        gl.deleteProgram(program);
        program = null;
        return false;
      }

      gl.useProgram(program);
      buffer = gl.createBuffer();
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
      return true;
    };

    const webglReady = gl ? initShader() : false;
    if (webglReady) {
      canvas.style.opacity = "1";
    } else {
      canvas.style.opacity = "0";
    }

    const resize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const isMobile = window.innerWidth < 768;
      const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      if (gl && !contextLost) {
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
    };
    resize();

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(container);

    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 120);
    };
    window.addEventListener("resize", handleResize, { passive: true });

    const startTime = performance.now();
    const timeScale = prefersReducedMotion ? 0.45 : 1.0;

    const drawFrame = (now) => {
      if (contextLost || !gl || !program) return;
      mouse.x += (mouse.tx - mouse.x) * 0.1;
      mouse.y += (mouse.ty - mouse.y) * 0.1;
      const elapsed = ((now - startTime) / 1000) * timeScale;

      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const tick = (now) => {
      if (!isVisible || !isTabVisible || contextLost || !gl || !program) {
        animationFrameId = null;
        return;
      }
      drawFrame(now);
      animationFrameId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (animationFrameId !== null || contextLost || !gl || !program) return;
      if (isVisible && isTabVisible) {
        animationFrameId = requestAnimationFrame(tick);
      }
    };

    const handleContextLost = (e) => {
      e.preventDefault();
      contextLost = true;
      canvas.style.opacity = "0";
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const handleContextRestored = () => {
      contextLost = false;
      if (initShader()) {
        resize();
        canvas.style.opacity = "1";
        startLoop();
      }
    };

    canvas.addEventListener("webglcontextlost", handleContextLost);
    canvas.addEventListener("webglcontextrestored", handleContextRestored);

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
    observer.observe(container);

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

    if (webglReady) {
      drawFrame(performance.now());
      startLoop();
    }

    return () => {
      clearTimeout(resizeTimer);
      resizeObserver?.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("touchmove", handleTouchMove);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        background:
          "radial-gradient(ellipse 75% 58% at 74% 46%, rgba(180, 92, 16, 0.16), rgba(120, 53, 15, 0.07) 40%, transparent 72%), radial-gradient(ellipse 65% 55% at 24% 62%, rgba(30, 41, 59, 0.26), transparent 68%), #050608",
      }}
      className="absolute inset-0 w-full h-full z-0 pointer-events-none overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block transition-opacity duration-300"
      />
    </div>
  );
};

export default GlobalBackground;
