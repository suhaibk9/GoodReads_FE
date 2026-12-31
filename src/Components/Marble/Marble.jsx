import { useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef } from "react";

const VERTEX = `
attribute vec2 uv;
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}`;

// Bands of ink pulled into waves by a comb, the way marbled endpapers are
// made. The mouse drags the ink along with it, and the ink settles back.
const FRAGMENT = `
precision highp float;
varying vec2 vUv;
uniform vec2 uSize;
uniform vec2 uMouse;
uniform vec2 uDrag;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

vec3 ink(float n) {
  n = mod(n, 6.0);
  if (n < 1.0) return vec3(0.059, 0.259, 0.286);
  if (n < 2.0) return vec3(0.941, 0.541, 0.463);
  if (n < 3.0) return vec3(0.965, 0.925, 0.878);
  if (n < 4.0) return vec3(0.059, 0.259, 0.286);
  if (n < 5.0) return vec3(0.851, 0.604, 0.169);
  return vec3(0.380, 0.600, 0.590);
}

void main() {
  vec2 p = vUv * uSize / 420.0;
  vec2 m = uMouse * uSize / 420.0;
  float near = exp(-dot(p - m, p - m) * 3.5);
  p -= uDrag * near * 1.5;

  p += (vec2(noise(p * 1.3), noise(p * 1.3 + 9.0)) - 0.5) * 0.5;
  // Every tooth of the comb pulls the ink down in a rounded scallop.
  float tooth = fract(p.x * 7.5) * 2.0 - 1.0;
  float scallop = 1.0 - pow(abs(tooth), 2.4);
  float v = p.y * 15.0 + scallop * 3.4 + noise(p * 2.6) * 2.6 + noise(p * 9.0) * 0.5;

  float band = floor(v);
  float edge = fract(v);
  float soft = 0.045;
  vec3 color = mix(ink(band - 1.0 + 60.0), ink(band + 60.0), smoothstep(0.0, soft, edge));
  color *= 0.96 + 0.06 * noise(p * 90.0);
  gl_FragColor = vec4(color, 1.0);
}`;

const LEAD = { stiffness: 220, damping: 26 };
const TRAIL = { stiffness: 45, damping: 9 };

const Marble = ({ className = "" }) => {
  const boxRef = useRef(null);
  const reduced = useReducedMotion();
  const x = useSpring(0.5, LEAD);
  const y = useSpring(0.5, LEAD);
  // The ink follows on a looser spring. How far it is behind is the drag.
  const trailX = useSpring(0.5, TRAIL);
  const trailY = useSpring(0.5, TRAIL);

  useEffect(() => {
    const box = boxRef.current;
    let stopped = false;
    let cleanup = () => {};

    // Loaded on its own, so the page never waits for the picture.
    import("ogl")
      .then(({ Mesh, Program, Renderer, Triangle }) => {
        if (stopped) return;
        const renderer = new Renderer({
          dpr: Math.min(1.5, window.devicePixelRatio || 1),
          alpha: false,
        });
        const { gl } = renderer;
        const uniforms = {
          uSize: { value: [1, 1] },
          uMouse: { value: [0.5, 0.5] },
          uDrag: { value: [0, 0] },
        };
        const mesh = new Mesh(gl, {
          geometry: new Triangle(gl),
          program: new Program(gl, {
            vertex: VERTEX,
            fragment: FRAGMENT,
            uniforms,
          }),
        });
        let frame = 0;
        const render = () => {
          frame = 0;
          uniforms.uMouse.value = [x.get(), y.get()];
          uniforms.uDrag.value = [
            x.get() - trailX.get(),
            y.get() - trailY.get(),
          ];
          renderer.render({ scene: mesh });
        };
        // Draws only when the ink moves; a still page costs nothing.
        const schedule = () => {
          if (!frame) frame = requestAnimationFrame(render);
        };

        const sizes = new ResizeObserver(() => {
          renderer.setSize(box.clientWidth, box.clientHeight);
          gl.canvas.style.width = "";
          gl.canvas.style.height = "";
          uniforms.uSize.value = [box.clientWidth, box.clientHeight];
          schedule();
        });
        const handleMove = (event) => {
          if (event.pointerType !== "mouse" || reduced) return;
          const rect = box.getBoundingClientRect();
          const goalX = (event.clientX - rect.left) / rect.width;
          const goalY = 1 - (event.clientY - rect.top) / rect.height;
          x.set(goalX);
          y.set(goalY);
          trailX.set(goalX);
          trailY.set(goalY);
        };

        box.appendChild(gl.canvas);
        gl.canvas.dataset.ready = "";
        sizes.observe(box);
        box.addEventListener("pointermove", handleMove);
        const stops = [x, y, trailX, trailY].map((value) =>
          value.on("change", schedule)
        );
        cleanup = () => {
          cancelAnimationFrame(frame);
          sizes.disconnect();
          stops.forEach((stop) => stop());
          box.removeEventListener("pointermove", handleMove);
          gl.canvas.remove();
          gl.getExtension("WEBGL_lose_context")?.loseContext();
        };
      })
      .catch(() => {}); // No WebGL: the CSS pattern stays.

    return () => {
      stopped = true;
      cleanup();
    };
  }, [reduced, trailX, trailY, x, y]);

  return (
    <div ref={boxRef} className={`marble ${className}`} aria-hidden="true" />
  );
};

export default Marble;
