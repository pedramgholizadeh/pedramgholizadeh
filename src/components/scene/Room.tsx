'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneState } from '@/lib/sceneState';
import { AirParticles, VolumetricFog } from './Atmosphere';
import { Lamp } from './Lamp';
import { LightShafts } from './LightShafts';
import {
  createCurtainTexture,
  createExteriorTexture,
  createFogTexture,
  createGlassReflectionTexture,
  createGlowTexture,
} from './textures';

interface RoomProps {
  mobile: boolean;
  reducedMotion: boolean;
}

const ROOM_DEEP = '#050607';
const CHARCOAL = '#15171A';
const SMOKE = '#34373A';
const CURTAIN = '#D5D3CD';
const DAYLIGHT = '#B9A27D';
const WARM_LIGHT = '#C6A04A';

const WINDOW_HEIGHT = 7.6;
const WINDOW_CENTER_Y = 2.35;
const FLOOR_Y = -1.45;

/**
 * A single, continuous room. The tall window sits on the right of the viewport;
 * everything else is atmosphere in front of and around it.
 */
export function Room({ mobile, reducedMotion }: RoomProps) {
  const width = mobile ? 3.4 : 4.55;
  const windowX = mobile ? 1.18 : 3.42;
  const exterior = useMemo(() => createExteriorTexture(), []);
  const curtainTexture = useMemo(() => createCurtainTexture(), []);
  const veilTexture = useMemo(() => createFogTexture(19), []);
  const glow = useMemo(() => createGlowTexture(), []);
  const reflection = useMemo(() => createGlassReflectionTexture(), []);

  const frameMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: CHARCOAL,
        roughness: 0.78,
        metalness: 0.14,
      }),
    [],
  );

  const curtainMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uMap: { value: curtainTexture },
          uColor: { value: new THREE.Color(CURTAIN) },
          uOpacity: { value: mobile ? 0.5 : 0.62 },
          uTime: { value: 0 },
          uWind: { value: 0.08 },
          uScroll: { value: 0 },
          uPointer: { value: new THREE.Vector2(0, 0) },
          uPointerVel: { value: new THREE.Vector2(0, 0) },
        },
        vertexShader: curtainVertexShader,
        fragmentShader: curtainFragmentShader,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
      }),
    [curtainTexture, mobile],
  );

  useFrame(({ clock }, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    const uniforms = curtainMaterial.uniforms;
    uniforms.uTime.value = clock.elapsedTime;
    uniforms.uWind.value = sceneState.wind;
    uniforms.uScroll.value +=
      (Math.min(sceneState.scrollVelocity, 1) - uniforms.uScroll.value) * Math.min(1, dt * 2.6);
    (uniforms.uPointer.value as THREE.Vector2).set(sceneState.pointerX, sceneState.pointerY);
    (uniforms.uPointerVel.value as THREE.Vector2).set(sceneState.pointerVX, sceneState.pointerVY);
  });

  useEffect(
    () => () => {
      exterior.dispose();
      curtainTexture.dispose();
      veilTexture.dispose();
      glow.dispose();
      reflection.dispose();
      frameMaterial.dispose();
      curtainMaterial.dispose();
    },
    [exterior, curtainTexture, veilTexture, glow, reflection, frameMaterial, curtainMaterial],
  );

  return (
    <group position={[windowX, 0, 0]}>
      <WallAndFloor width={width} frameMaterial={frameMaterial} />
      <ExteriorView
        width={width}
        exterior={exterior}
        veil={veilTexture}
        glow={glow}
        reducedMotion={reducedMotion}
      />
      <ArchitecturalWindow width={width} frameMaterial={frameMaterial} reflection={reflection} />

      <Curtain
        width={width * 0.94}
        height={WINDOW_HEIGHT * 0.99}
        material={curtainMaterial}
        mobile={mobile}
      />

      <LightShafts width={width} mobile={mobile} reducedMotion={reducedMotion} />

      <Lamp
        position={[width * 0.32, FLOOR_Y, -3.68]}
        scale={mobile ? 0.86 : 1}
        glow={glow}
        reducedMotion={reducedMotion}
      />

      <VolumetricFog
        width={width}
        height={WINDOW_HEIGHT}
        mobile={mobile}
        reducedMotion={reducedMotion}
      />
      <AirParticles
        width={width}
        height={WINDOW_HEIGHT}
        mobile={mobile}
        reducedMotion={reducedMotion}
      />

      <ambientLight intensity={0.1} color={DAYLIGHT} />
      <hemisphereLight args={[DAYLIGHT, ROOM_DEEP, 0.13]} />
      <directionalLight
        position={[-1.4, 6.4, -5.2]}
        target-position={[-0.8, 1.1, 0.6]}
        intensity={mobile ? 0.12 : 0.19}
        color={DAYLIGHT}
      />
      <directionalLight position={[2.8, 3.4, -4.2]} intensity={0.055} color={WARM_LIGHT} />
    </group>
  );
}

/** Dark wall returns around the opening, plus a barely lit floor plane. */
function WallAndFloor({ width, frameMaterial }: { width: number; frameMaterial: THREE.Material }) {
  const top = WINDOW_CENTER_Y + WINDOW_HEIGHT / 2;
  const bottom = WINDOW_CENTER_Y - WINDOW_HEIGHT / 2;

  const walls: Array<{ key: string; position: [number, number, number]; size: [number, number] }> = [
    { key: 'left', position: [-(width / 2 + 3.4), WINDOW_CENTER_Y, -4.82], size: [6.8, 15] },
    { key: 'right', position: [width / 2 + 2.6, WINDOW_CENTER_Y, -4.82], size: [5.2, 15] },
    { key: 'top', position: [0, top + 3.2, -4.82], size: [width + 8, 6.4] },
    { key: 'bottom', position: [0, bottom - 2.8, -4.82], size: [width + 8, 5.6] },
  ];

  return (
    <group>
      {walls.map((wall) => (
        <mesh key={wall.key} position={wall.position}>
          <planeGeometry args={wall.size} />
          <meshBasicMaterial color={ROOM_DEEP} toneMapped={false} />
        </mesh>
      ))}
      <mesh position={[0, FLOOR_Y, 0.4]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[13, 11]} />
        <meshBasicMaterial color="#07080A" toneMapped={false} />
      </mesh>
      <mesh position={[0, bottom - 0.03, -4.66]} material={frameMaterial}>
        <boxGeometry args={[width + 0.22, 0.11, 0.24]} />
      </mesh>
    </group>
  );
}

/** Single hazy exterior visible through one tall architectural opening. */
function ExteriorView({
  width,
  exterior,
  veil,
  glow,
  reducedMotion,
}: {
  width: number;
  exterior: THREE.Texture;
  veil: THREE.Texture;
  glow: THREE.Texture;
  reducedMotion: boolean;
}) {
  const haze = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (reducedMotion || !haze.current) return;
    haze.current.position.x = Math.sin(clock.elapsedTime * 0.017) * 0.1;
    haze.current.position.y = WINDOW_CENTER_Y + Math.cos(clock.elapsedTime * 0.012) * 0.07;
  });

  return (
    <group>
      <mesh position={[0, WINDOW_CENTER_Y, -5.16]}>
        <planeGeometry args={[width + 0.4, WINDOW_HEIGHT + 0.35]} />
        <meshBasicMaterial
          map={exterior}
          color={DAYLIGHT}
          transparent
          opacity={0.86}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={haze} position={[0, WINDOW_CENTER_Y, -5.02]}>
        <planeGeometry args={[width + 0.7, WINDOW_HEIGHT + 0.5]} />
        <meshBasicMaterial
          map={veil}
          color={SMOKE}
          transparent
          opacity={0.42}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[width * 0.18, WINDOW_CENTER_Y + 1.8, -4.98]}>
        <planeGeometry args={[width * 1.15, 4.6]} />
        <meshBasicMaterial
          map={glow}
          color={DAYLIGHT}
          transparent
          opacity={0.12}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

/**
 * One tall opening with a slim top transom. No four-equal-pane grid: the frame
 * reads as architecture because it is uneven, recessed and partly veiled.
 */
function ArchitecturalWindow({
  width,
  frameMaterial,
  reflection,
}: {
  width: number;
  frameMaterial: THREE.Material;
  reflection: THREE.Texture;
}) {
  const frame = 0.085;
  const transomY = WINDOW_CENTER_Y + WINDOW_HEIGHT * 0.31;
  const bars: Array<{ key: string; position: [number, number, number]; size: [number, number, number] }> = [
    {
      key: 'left',
      position: [-width / 2 + frame / 2, WINDOW_CENTER_Y, -4.77],
      size: [frame, WINDOW_HEIGHT, 0.11],
    },
    {
      key: 'right',
      position: [width / 2 - frame / 2, WINDOW_CENTER_Y, -4.77],
      size: [frame, WINDOW_HEIGHT, 0.11],
    },
    {
      key: 'top',
      position: [0, WINDOW_CENTER_Y + WINDOW_HEIGHT / 2 - frame / 2, -4.77],
      size: [width, frame, 0.11],
    },
    {
      key: 'bottom',
      position: [0, WINDOW_CENTER_Y - WINDOW_HEIGHT / 2 + frame / 2, -4.77],
      size: [width, frame, 0.11],
    },
    {
      key: 'transom',
      position: [0, transomY, -4.75],
      size: [width - frame * 2, 0.045, 0.08],
    },
  ];

  return (
    <group>
      <mesh position={[0, WINDOW_CENTER_Y, -4.86]}>
        <planeGeometry args={[width, WINDOW_HEIGHT]} />
        <meshBasicMaterial
          color={DAYLIGHT}
          transparent
          opacity={0.11}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[0, WINDOW_CENTER_Y, -4.845]}>
        <planeGeometry args={[width, WINDOW_HEIGHT]} />
        <meshBasicMaterial
          map={reflection}
          color={CURTAIN}
          transparent
          opacity={0.075}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      {bars.map((bar) => (
        <mesh key={bar.key} position={bar.position} material={frameMaterial}>
          <boxGeometry args={bar.size} />
        </mesh>
      ))}
    </group>
  );
}

/** Subdivided sheer fabric with organic, height-weighted vertex deformation. */
function Curtain({
  width,
  height,
  material,
  mobile,
}: {
  width: number;
  height: number;
  material: THREE.ShaderMaterial;
  mobile: boolean;
}) {
  const segmentsX = mobile ? 28 : 48;
  const segmentsY = mobile ? 52 : 96;

  return (
    <mesh
      material={material}
      position={[0, WINDOW_CENTER_Y, -4.52]}
      frustumCulled={false}
    >
      <planeGeometry args={[width, height, segmentsX, segmentsY]} />
    </mesh>
  );
}

const curtainVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uWind;
  uniform float uScroll;
  uniform vec2 uPointer;
  uniform vec2 uPointerVel;
  varying vec2 vUv;
  varying float vFold;
  varying float vMotion;

  void main() {
    vUv = uv;
    vec3 p = position;

    float lower = 1.0 - smoothstep(0.48, 0.98, uv.y);
    float sides = smoothstep(0.0, 0.09, uv.x) * (1.0 - smoothstep(0.91, 1.0, uv.x));
    float motionMask = (0.18 + lower * 0.95) * sides;

    float folds = sin(uv.x * 56.5 + sin(uv.y * 2.35 + uTime * 0.11) * 0.85);
    float traveling = sin(uv.x * 7.2 - uTime * 0.29 + uv.y * 5.4) *
                      sin(uv.y * 3.1 + uTime * 0.14);
    float irregular = sin(uv.x * 21.7 + uv.y * 9.1 + uTime * 0.19) * 0.4 +
                      sin(uv.x * 12.3 - uv.y * 13.6 - uTime * 0.23) * 0.24;

    vec2 pointerUv = vec2((uPointer.x + 1.0) * 0.5, (uPointer.y + 1.0) * 0.5);
    vec2 delta = uv - pointerUv;
    float force = exp(-dot(delta, delta) * 5.5);
    float airflow = uPointerVel.x * force;

    float cloth = folds * 0.055 + traveling * 0.032 + irregular * 0.012;
    p.z += cloth * (0.68 + uWind * 1.35 + uScroll * 0.22) * motionMask;
    p.z += airflow * 0.085 * motionMask;
    p.x += sin(uTime * 0.17 + uv.y * 3.2) * 0.032 * motionMask * (0.7 + uWind);
    p.x += airflow * 0.055 * motionMask;
    p.y += traveling * 0.013 * motionMask;
    p.y += sin(uTime * 0.31 + uv.x * 18.0) * 0.007 * motionMask * (0.4 + uWind);

    vFold = 0.5 + 0.5 * folds;
    vMotion = motionMask;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const curtainFragmentShader = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;
  varying float vFold;
  varying float vMotion;

  void main() {
    vec4 weave = texture2D(uMap, vUv);
    float sides = smoothstep(0.0, 0.075, vUv.x) * (1.0 - smoothstep(0.925, 1.0, vUv.x));
    float top = 1.0 - smoothstep(0.965, 1.0, vUv.y);
    float hem = smoothstep(0.0, 0.045, vUv.y);
    float foldShade = 0.79 + vFold * 0.21;
    float backlight = 0.88 + 0.12 * sin(vUv.x * 3.14159);
    vec3 color = uColor * foldShade * backlight;
    float alpha = (weave.a * 0.74 + 0.05) * uOpacity * sides * top * hem * foldShade;
    alpha *= 0.94 + vMotion * 0.08;
    gl_FragColor = vec4(color, alpha);
  }
`;
