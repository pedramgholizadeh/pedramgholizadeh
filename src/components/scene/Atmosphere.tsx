'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneState } from '@/lib/sceneState';

interface AtmosphereProps {
  width: number;
  height: number;
  mobile: boolean;
  reducedMotion: boolean;
}

interface FogLayerConfig {
  z: number;
  y: number;
  scale: number;
  opacity: number;
  speed: number;
}

const fogLayers: FogLayerConfig[] = [
  { z: -3.5, y: 2.7, scale: 1.0, opacity: 0.2, speed: 0.016 },
  { z: -2.2, y: 1.9, scale: 1.12, opacity: 0.15, speed: 0.022 },
  { z: -0.9, y: 1.1, scale: 1.24, opacity: 0.11, speed: 0.013 },
  { z: 0.5, y: 0.35, scale: 1.36, opacity: 0.075, speed: 0.019 },
];

/**
 * Layered, shader-driven smoke. Each sheet has its own depth, drift and noise
 * seed; pointer velocity acts as a soft local force rather than parallax.
 */
export function VolumetricFog({ width, height, mobile, reducedMotion }: AtmosphereProps) {
  const group = useRef<THREE.Group>(null);
  const activeLayers = useMemo(() => (mobile ? fogLayers.slice(0, 3) : fogLayers), [mobile]);
  const size = useMemo<[number, number]>(() => [width * 1.85, height * 1.15], [width, height]);

  const materials = useMemo(
    () =>
      activeLayers.map(
        (layer, index) =>
          new THREE.ShaderMaterial({
            uniforms: {
              uTime: { value: 0 },
              uWind: { value: 0.08 },
              uScroll: { value: 0 },
              uPointer: { value: new THREE.Vector2(0, 0) },
              uPointerVel: { value: new THREE.Vector2(0, 0) },
              uOpacity: { value: layer.opacity * (mobile ? 0.82 : 1) },
              uSeed: { value: index * 7.31 + 1.7 },
              uSpeed: { value: layer.speed },
              uSmoke: { value: new THREE.Color('#34373A') },
              uSun: { value: new THREE.Color('#B9A27D') },
              uAmber: { value: new THREE.Color('#C6A04A') },
            },
            vertexShader: fogVertexShader,
            fragmentShader: fogFragmentShader,
            transparent: true,
            depthWrite: false,
            side: THREE.DoubleSide,
            toneMapped: false,
          }),
      ),
    [activeLayers, mobile],
  );

  useFrame(({ clock }, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    const pointer = new THREE.Vector2(sceneState.pointerX, sceneState.pointerY);
    const pointerVel = new THREE.Vector2(sceneState.pointerVX, sceneState.pointerVY);

    materials.forEach((material, index) => {
      const uniforms = material.uniforms;
      uniforms.uTime.value = clock.elapsedTime;
      uniforms.uWind.value = sceneState.wind;
      uniforms.uScroll.value +=
        (Math.min(sceneState.scrollVelocity, 1) - uniforms.uScroll.value) * Math.min(1, dt * 2.4);
      (uniforms.uPointer.value as THREE.Vector2).copy(pointer);
      (uniforms.uPointerVel.value as THREE.Vector2).copy(pointerVel);
    });

    if (group.current) {
      group.current.children.forEach((child, index) => {
        const layer = activeLayers[index];
        child.position.x =
          Math.sin(clock.elapsedTime * layer.speed + index * 2.1) * (0.16 - index * 0.025) +
          sceneState.pointerVX * 0.06;
        child.position.y =
          layer.y + Math.cos(clock.elapsedTime * layer.speed * 0.8 + index) * 0.07;
      });
    }
  });

  useEffect(
    () => () => {
      materials.forEach((material) => material.dispose());
    },
    [materials],
  );

  return (
    <group ref={group}>
      {activeLayers.map((layer, index) => (
        <mesh
          key={index}
          position={[0, layer.y, layer.z]}
          material={materials[index]}
          frustumCulled={false}
        >
          <planeGeometry args={size} />
        </mesh>
      ))}
    </group>
  );
}

/** Fine dust and smoke motes; they drift with the same airflow as the fog. */
export function AirParticles({ width, height, mobile, reducedMotion }: AtmosphereProps) {
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uWind: { value: 0.08 },
        uScroll: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uPointerVel: { value: new THREE.Vector2(0, 0) },
        uWidth: { value: width },
        uHeight: { value: height },
        uPixelRatio: { value: 1 },
        uOpacity: { value: mobile ? 0.12 : 0.18 },
        uSmoke: { value: new THREE.Color('#77736D') },
        uAmber: { value: new THREE.Color('#C6A04A') },
      },
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    });
  }, [mobile, width, height]);

  const geometry = useMemo(() => createParticleGeometry(mobile ? 70 : 190, width, height), [mobile, width, height]);

  useFrame(({ clock, gl }, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    const uniforms = material.uniforms;
    uniforms.uTime.value = clock.elapsedTime;
    uniforms.uWind.value = sceneState.wind;
    uniforms.uScroll.value +=
      (Math.min(sceneState.scrollVelocity, 1) - uniforms.uScroll.value) * Math.min(1, dt * 2.8);
    (uniforms.uPointer.value as THREE.Vector2).set(sceneState.pointerX, sceneState.pointerY);
    (uniforms.uPointerVel.value as THREE.Vector2).set(sceneState.pointerVX, sceneState.pointerVY);
    uniforms.uPixelRatio.value = gl.getPixelRatio();
  });

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  return <points geometry={geometry} material={material} frustumCulled={false} />;
}

function createParticleGeometry(count: number, width: number, height: number): THREE.BufferGeometry {
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  const sizes = new Float32Array(count);
  const warmth = new Float32Array(count);
  let state = 9137;
  const random = () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };

  for (let index = 0; index < count; index += 1) {
    positions[index * 3] = (random() - 0.42) * width;
    positions[index * 3 + 1] = -1.6 + random() * (height + 1.2);
    positions[index * 3 + 2] = -4.5 + random() * 5.2;
    seeds[index] = random();
    sizes[index] = 0.35 + random() * 0.95;
    warmth[index] = random() > 0.76 ? 1 : 0;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aWarmth', new THREE.BufferAttribute(warmth, 1));
  return geometry;
}

const fogVertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fogFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uWind;
  uniform float uScroll;
  uniform vec2 uPointer;
  uniform vec2 uPointerVel;
  uniform float uOpacity;
  uniform float uSeed;
  uniform float uSpeed;
  uniform vec3 uSmoke;
  uniform vec3 uSun;
  uniform vec3 uAmber;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 5; i++) {
      value += amplitude * noise(p);
      p = p * 2.02 + vec2(11.7, 5.3);
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 localPointer = vec2((uPointer.x + 1.0) * 0.5, (uPointer.y + 1.0) * 0.5);
    vec2 delta = vUv - localPointer;
    float influence = exp(-dot(delta, delta) * 8.0);
    vec2 force = uPointerVel * influence * 1.05;
    force += vec2(-force.y, force.x) * 0.35;

    vec2 p = vUv * vec2(3.2, 2.1) + vec2(uSeed, uSeed * 0.37);
    p += force;
    p.x += uTime * uSpeed + uScroll * 0.24 * (0.4 + vUv.y);
    p.y += sin(uTime * uSpeed * 0.7 + uSeed) * 0.13 + uPointerVel.y * influence * 0.4;

    float warp = fbm(p * 0.72 + vec2(uTime * 0.008, 0.0));
    float density = fbm(p + warp * 1.35);
    density = smoothstep(0.4, 0.78, density);

    float edge =
      smoothstep(0.0, 0.24, vUv.x) *
      (1.0 - smoothstep(0.76, 1.0, vUv.x)) *
      smoothstep(0.0, 0.18, vUv.y) *
      (1.0 - smoothstep(0.82, 1.0, vUv.y));

    float lightBand = exp(-pow((vUv.x - (0.86 - vUv.y * 0.46)) * 3.1, 2.0));
    float lampBand = exp(-pow((vUv.x - 0.93) * 5.5, 2.0) - pow((vUv.y - 0.22) * 3.2, 2.0));
    vec3 color = mix(uSmoke, uSun, lightBand * 0.42);
    color = mix(color, uAmber, lampBand * 0.3);

    float alpha = density * edge * uOpacity * (0.82 + uWind * 0.3 + uScroll * 0.16);
    gl_FragColor = vec4(color, alpha);
  }
`;

const particleVertexShader = /* glsl */ `
  attribute float aSeed;
  attribute float aSize;
  attribute float aWarmth;
  uniform float uTime;
  uniform float uWind;
  uniform float uScroll;
  uniform vec2 uPointer;
  uniform vec2 uPointerVel;
  uniform float uWidth;
  uniform float uHeight;
  uniform float uPixelRatio;
  varying float vAlpha;
  varying float vWarmth;

  void main() {
    vec3 p = position;
    float drift = aSeed * 18.0;
    p.x += sin(uTime * (0.05 + aSeed * 0.045) + drift) * (0.09 + uWind * 0.12);
    p.y += cos(uTime * (0.04 + aSeed * 0.035) + drift * 0.7) * 0.1;
    p.x += uScroll * (0.16 + aSeed * 0.1);

    vec2 particleUv = vec2(p.x / uWidth + 0.5, p.y / uHeight + 0.5);
    vec2 pointerUv = vec2((uPointer.x + 1.0) * 0.5, (uPointer.y + 1.0) * 0.5);
    vec2 delta = particleUv - pointerUv;
    float influence = exp(-dot(delta, delta) * 7.0);
    p.xz += uPointerVel * influence * 0.72;

    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = clamp((1.0 + aSize * 1.8) * uPixelRatio * (7.0 / max(-mvPosition.z, 1.0)), 0.6, 4.2);
    vAlpha = (0.35 + aSeed * 0.65) * (0.65 + uWind * 0.35);
    vWarmth = aWarmth;
  }
`;

const particleFragmentShader = /* glsl */ `
  uniform vec3 uSmoke;
  uniform vec3 uAmber;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vWarmth;

  void main() {
    float distance = length(gl_PointCoord - vec2(0.5));
    float soft = smoothstep(0.5, 0.04, distance);
    vec3 color = mix(uSmoke, uAmber, vWarmth * 0.7);
    gl_FragColor = vec4(color, soft * vAlpha * uOpacity);
  }
`;
