"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  AdditiveBlending,
  Color,
  MathUtils,
  ShaderMaterial,
  Vector2,
  Vector3,
} from "three";

type ParticlePreset = {
  columns: number;
  rows: number;
  dpr: number;
};

type NavigatorWithDeviceMemory = Navigator & {
  readonly deviceMemory?: number;
};

type ParticleAttributes = {
  positions: Float32Array;
  seeds: Float32Array;
  layers: Float32Array;
};

type ParticleUniforms = {
  uTime: { value: number };
  uPixelRatio: { value: number };
  uSize: { value: number };
  uPointer: { value: Vector2 };
  uPointerStrength: { value: number };
  uViolet: { value: Color };
  uBlue: { value: Color };
  uCyan: { value: Color };
};

function formatSvgNumber(value: number) {
  return value.toFixed(3).replace(/\.?0+$/, "");
}

const fallbackRows = Array.from({ length: 12 }, (_, row) =>
  Array.from({ length: 23 }, (_, column) => ({
    x: formatSvgNumber(column * 4.5 + 1),
    y: formatSvgNumber(
      50 +
        Math.sin(column * 0.6 + row * 0.42) * 10 +
        Math.cos(column * 0.22 - row * 0.7) * 5 -
        row * 2.6,
    ),
    opacity: formatSvgNumber(0.2 + ((column + row) % 5) * 0.13),
  })),
);

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSize;
  uniform vec2 uPointer;
  uniform float uPointerStrength;

  attribute float aSeed;
  attribute float aLayer;

  varying float vElevation;
  varying float vMix;
  varying float vAlpha;

  float hash(float value) {
    return fract(sin(value * 127.1) * 43758.5453123);
  }

  float noise(vec2 point) {
    vec2 index = floor(point);
    vec2 fraction = fract(point);
    fraction = fraction * fraction * (3.0 - 2.0 * fraction);

    float a = hash(index.x + index.y * 57.0);
    float b = hash(index.x + 1.0 + index.y * 57.0);
    float c = hash(index.x + (index.y + 1.0) * 57.0);
    float d = hash(index.x + 1.0 + (index.y + 1.0) * 57.0);

    return mix(mix(a, b, fraction.x), mix(c, d, fraction.x), fraction.y);
  }

  void main() {
    vec3 point = position;
    float time = uTime * 0.26;

    float slowWave = sin(point.x * 1.38 + time * 2.0 + aLayer * 1.7);
    float crossWave = cos(point.z * 2.05 - time * 1.55 + aSeed * 3.0);
    float fineWave = sin((point.x + point.z) * 3.2 + time * 3.4 + aSeed * 6.283);
    float grain = noise(vec2(point.x * 1.15 + time, point.z * 1.1 - time));

    float elevation = slowWave * 0.38 + crossWave * 0.22 + fineWave * 0.075 + (grain - 0.5) * 0.18;
    point.y += elevation;

    vec2 waveSpace = vec2(point.x * 0.23, point.z * 0.34 + elevation * 0.24);
    vec2 pointerOffset = waveSpace - uPointer;
    float pointerDistance = length(pointerOffset);
    float pointerInfluence = smoothstep(0.58, 0.0, pointerDistance) * uPointerStrength;
    point.y += pointerInfluence * 0.52;
    point.x += normalize(vec2(pointerOffset.x, 0.0001)).x * pointerInfluence * 0.16;

    float horizontalFade = smoothstep(4.65, 2.15, abs(point.x));
    float depthFade = smoothstep(2.75, 0.72, abs(point.z));
    float flicker = 0.72 + 0.28 * sin(uTime * 0.8 + aSeed * 8.0);

    vElevation = elevation;
    vMix = clamp((point.x + 4.4) / 8.8 + elevation * 0.16, 0.0, 1.0);
    vAlpha = horizontalFade * depthFade * flicker * (0.45 + pointerInfluence * 0.48);

    vec4 modelViewPosition = modelViewMatrix * vec4(point, 1.0);
    gl_Position = projectionMatrix * modelViewPosition;
    gl_PointSize = uSize * uPixelRatio * (1.0 + pointerInfluence * 0.85) * (6.8 / -modelViewPosition.z);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uViolet;
  uniform vec3 uBlue;
  uniform vec3 uCyan;

  varying float vElevation;
  varying float vMix;
  varying float vAlpha;

  void main() {
    vec2 centered = gl_PointCoord - vec2(0.5);
    float distanceFromCenter = length(centered);
    float particle = smoothstep(0.5, 0.08, distanceFromCenter);

    vec3 violetToBlue = mix(uViolet, uBlue, smoothstep(0.0, 0.62, vMix));
    vec3 color = mix(violetToBlue, uCyan, smoothstep(0.48, 1.0, vMix + vElevation * 0.18));
    float glow = smoothstep(0.5, 0.0, distanceFromCenter) * 0.42;

    gl_FragColor = vec4(color + glow, particle * vAlpha);
  }
`;

function supportsWebGl() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function readReducedMotionPreference() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getParticlePreset(): ParticlePreset {
  const width = window.innerWidth;
  const hardwareConcurrency = navigator.hardwareConcurrency ?? 4;
  const deviceMemory =
    (navigator as NavigatorWithDeviceMemory).deviceMemory ?? 4;
  const lowPowerDevice = hardwareConcurrency <= 4 || deviceMemory <= 4;
  const mobile = width < 640;
  const tablet = width < 1024;

  if (mobile) {
    return {
      columns: lowPowerDevice ? 64 : 78,
      rows: lowPowerDevice ? 30 : 34,
      dpr: Math.min(window.devicePixelRatio || 1, 1.2),
    };
  }

  if (tablet) {
    return {
      columns: lowPowerDevice ? 88 : 104,
      rows: lowPowerDevice ? 36 : 42,
      dpr: Math.min(window.devicePixelRatio || 1, 1.3),
    };
  }

  return {
    columns: lowPowerDevice ? 110 : 144,
    rows: lowPowerDevice ? 42 : 52,
    dpr: Math.min(window.devicePixelRatio || 1, 1.5),
  };
}

function createParticleAttributes({ columns, rows }: ParticlePreset) {
  const particleCount = columns * rows;
  const positions = new Float32Array(particleCount * 3);
  const seeds = new Float32Array(particleCount);
  const layers = new Float32Array(particleCount);
  let cursor = 0;

  for (let row = 0; row < rows; row += 1) {
    const rowProgress = rows === 1 ? 0 : row / (rows - 1);
    const z = MathUtils.lerp(-2.65, 2.65, rowProgress);

    for (let column = 0; column < columns; column += 1) {
      const columnProgress = columns === 1 ? 0 : column / (columns - 1);
      const x = MathUtils.lerp(-4.7, 4.7, columnProgress);
      const seed = MathUtils.euclideanModulo(
        Math.sin((column + 1) * 12.9898 + (row + 1) * 78.233) * 43758.5453,
        1,
      );

      positions[cursor * 3] = x;
      positions[cursor * 3 + 1] = (seed - 0.5) * 0.08;
      positions[cursor * 3 + 2] = z;
      seeds[cursor] = seed;
      layers[cursor] = rowProgress;
      cursor += 1;
    }
  }

  return { positions, seeds, layers } satisfies ParticleAttributes;
}

function useParticleRuntime() {
  const [mounted, setMounted] = useState(false);
  const [webGlAvailable, setWebGlAvailable] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [documentVisible, setDocumentVisible] = useState(true);
  const [inView, setInView] = useState(true);
  const [preset, setPreset] = useState<ParticlePreset>({
    columns: 110,
    rows: 42,
    dpr: 1,
  });
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const initializeRuntime = () => {
      setMounted(true);
      setWebGlAvailable(supportsWebGl());
      setReducedMotion(readReducedMotionPreference());
      setDocumentVisible(document.visibilityState === "visible");
      setPreset(getParticlePreset());
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };

    const handleVisibilityChange = () => {
      setDocumentVisible(document.visibilityState === "visible");
    };

    const handleResize = () => {
      setPreset(getParticlePreset());
    };

    const animationFrame = window.requestAnimationFrame(initializeRuntime);
    mediaQuery.addEventListener("change", handleMotionChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("resize", handleResize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry?.isIntersecting ?? true);
      },
      { threshold: 0.05 },
    );

    const root = rootRef.current;
    if (root) {
      observer.observe(root);
    }

    return () => {
      window.cancelAnimationFrame(animationFrame);
      mediaQuery.removeEventListener("change", handleMotionChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
    };
  }, []);

  return {
    rootRef,
    mounted,
    webGlAvailable,
    reducedMotion,
    active: webGlAvailable && !reducedMotion && documentVisible && inView,
    preset,
  };
}

function ParticleField({
  active,
  preset,
}: {
  active: boolean;
  preset: ParticlePreset;
}) {
  const materialRef = useRef<ShaderMaterial>(null);
  const pointerTarget = useRef(new Vector2(0, 0));
  const cameraTarget = useRef(new Vector3(0, 0, 6.2));
  const { camera, pointer, viewport } = useThree();
  const attributes = useMemo(() => createParticleAttributes(preset), [preset]);
  const uniforms = useMemo<ParticleUniforms>(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: preset.dpr },
      uSize: { value: viewport.width < 6 ? 2.9 : 3.35 },
      uPointer: { value: new Vector2(0, 0) },
      uPointerStrength: { value: 0 },
      uViolet: { value: new Color("#c084fc") },
      uBlue: { value: new Color("#4f7cff") },
      uCyan: { value: new Color("#18c8ff") },
    }),
    [preset.dpr, viewport.width],
  );

  useEffect(() => {
    camera.position.set(0, 0, 6.2);
    camera.lookAt(0, 0, 0);
  }, [camera]);

  useEffect(() => {
    const material = materialRef.current;
    if (!material) {
      return;
    }

    material.uniforms.uPixelRatio.value = preset.dpr;
    material.uniforms.uSize.value = viewport.width < 6 ? 2.9 : 3.35;
  }, [preset.dpr, viewport.width]);

  useFrame(({ clock }, delta) => {
    const material = materialRef.current;
    if (!material || !active) {
      return;
    }

    pointerTarget.current.set(pointer.x, pointer.y);
    material.uniforms.uTime.value = clock.elapsedTime;
    material.uniforms.uPointer.value.lerp(pointerTarget.current, 0.055);
    material.uniforms.uPointerStrength.value = MathUtils.lerp(
      material.uniforms.uPointerStrength.value,
      pointer.length() > 0.02 ? 1 : 0.18,
      1 - Math.exp(-delta * 3.4),
    );

    cameraTarget.current.set(pointer.x * 0.32, pointer.y * 0.18, 6.2);
    camera.position.lerp(cameraTarget.current, 1 - Math.exp(-delta * 1.8));
    camera.lookAt(0, 0, 0);
  });

  return (
    <points frustumCulled={false} rotation={[-0.34, 0.03, -0.12]}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[attributes.positions, 3]}
        />
        <bufferAttribute
          attach="attributes-aSeed"
          args={[attributes.seeds, 1]}
        />
        <bufferAttribute
          attach="attributes-aLayer"
          args={[attributes.layers, 1]}
        />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        blending={AdditiveBlending}
        depthWrite={false}
        fragmentShader={fragmentShader}
        transparent
        uniforms={uniforms}
        vertexShader={vertexShader}
      />
    </points>
  );
}

function StaticParticleFallback() {
  return (
    <>
      <div className="particle-glow" />
      <svg
        viewBox="0 0 105 72"
        preserveAspectRatio="xMidYMid meet"
        role="presentation"
      >
        <defs>
          <linearGradient id="particle-gradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#c084fc" />
            <stop offset="0.48" stopColor="#6366f1" />
            <stop offset="1" stopColor="#18c8ff" />
          </linearGradient>
        </defs>
        {fallbackRows.map((row, rowIndex) => (
          <g
            key={rowIndex}
            className="particle-row"
            style={{ animationDelay: `${rowIndex * -0.18}s` }}
          >
            <path
              d={row
                .map(
                  (point, index) =>
                    `${index === 0 ? "M" : "L"}${point.x} ${point.y}`,
                )
                .join(" ")}
              stroke="url(#particle-gradient)"
              strokeOpacity="0.11"
              strokeWidth="0.18"
              fill="none"
            />
            {row.map((point) => (
              <circle
                key={`${point.x}-${point.y}`}
                cx={point.x}
                cy={point.y}
                r="0.38"
                fill="url(#particle-gradient)"
                opacity={point.opacity}
              />
            ))}
          </g>
        ))}
      </svg>
    </>
  );
}

export function ParticleHero() {
  const { rootRef, mounted, webGlAvailable, reducedMotion, active, preset } =
    useParticleRuntime();
  const showFallback = !mounted || !webGlAvailable || reducedMotion;

  return (
    <div
      ref={rootRef}
      className="particle-hero"
      aria-hidden="true"
      data-active={active}
      data-particle-count={preset.columns * preset.rows}
    >
      {showFallback ? (
        <StaticParticleFallback />
      ) : (
        <>
          <div className="particle-glow" />
          <Canvas
            camera={{ position: [0, 0, 6.2], fov: 44, near: 0.1, far: 20 }}
            className="particle-canvas"
            dpr={preset.dpr}
            frameloop={active ? "always" : "demand"}
            gl={{
              alpha: true,
              antialias: false,
              depth: false,
              powerPreference: "high-performance",
            }}
            onCreated={({ gl }) => {
              gl.setClearColor(0x000000, 0);
            }}
          >
            <ParticleField active={active} preset={preset} />
          </Canvas>
        </>
      )}
      <p className="sr-only">Decorative animated data particle wave</p>
    </div>
  );
}
