'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneState } from '@/lib/sceneState';
import { createPebbleTexture } from './textures';

interface WetGroundProps {
  mobile: boolean;
  reducedMotion: boolean;
}

interface Stone {
  x: number;
  z: number;
  scale: number;
  phase: number;
  drift: number;
  color: THREE.Color;
}

/** A shallow, dark pool seen from above. Water ripples; aggregate sits below. */
export function WetGround({ mobile, reducedMotion }: WetGroundProps) {
  const stonesRef = useRef<THREE.InstancedMesh>(null);
  const texture = useMemo(() => createPebbleTexture(), []);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uMap: { value: texture },
          uTime: { value: 0 },
          uPointer: { value: new THREE.Vector2(0, 0.3) },
          uPointerVel: { value: new THREE.Vector2(0, 0) },
          uScroll: { value: 0 },
          uProgress: { value: 0 },
        },
        vertexShader: waterVertexShader,
        fragmentShader: waterFragmentShader,
        toneMapped: false,
      }),
    [texture],
  );

  const stones = useMemo<Stone[]>(() => {
    let seed = 7043;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const count = mobile ? 54 : 108;
    const ash = new THREE.Color('#5f6261');
    const amber = new THREE.Color('#b59a72');

    return Array.from({ length: count }, () => ({
      x: (random() - 0.5) * 18,
      z: (random() - 0.5) * 13,
      scale: 0.55 + random() * 1.25,
      phase: random() * Math.PI * 2,
      drift: 0.4 + random() * 1.3,
      color: random() > 0.82 ? amber.clone().multiplyScalar(0.55 + random() * 0.35) : ash.clone().multiplyScalar(0.45 + random() * 0.5),
    }));
  }, [mobile]);

  const stoneGeometry = useMemo(() => new THREE.DodecahedronGeometry(0.09, 0), []);
  const stoneMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#ffffff',
        roughness: 0.62,
        metalness: 0.08,
        flatShading: true,
      }),
    [],
  );

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    const mesh = stonesRef.current;
    if (!mesh) return;
    stones.forEach((stone, index) => mesh.setColorAt(index, stone.color));
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [stones]);

  useEffect(
    () => () => {
      texture.dispose();
      material.dispose();
      stoneGeometry.dispose();
      stoneMaterial.dispose();
    },
    [texture, material, stoneGeometry, stoneMaterial],
  );

  useFrame(({ clock }) => {
    const time = clock.elapsedTime;
    const uniforms = material.uniforms;

    if (reducedMotion) {
      uniforms.uTime.value = 0;
      uniforms.uPointer.value.set(0, 0.3);
      uniforms.uPointerVel.value.set(0, 0);
      uniforms.uScroll.value = 0;
      uniforms.uProgress.value = 0;
      return;
    }

    uniforms.uTime.value = time;
    (uniforms.uPointer.value as THREE.Vector2).set(sceneState.pointerX, sceneState.pointerY);
    (uniforms.uPointerVel.value as THREE.Vector2).set(sceneState.pointerVX, sceneState.pointerVY);
    uniforms.uScroll.value +=
      (Math.min(sceneState.scrollVelocity, 1) - uniforms.uScroll.value) * 0.08;
    uniforms.uProgress.value += (sceneState.progress - uniforms.uProgress.value) * 0.08;

    const mesh = stonesRef.current;
    if (!mesh) return;

    const scrollShift = sceneState.progress * 1.65 + sceneState.scrollVelocity * 0.36;
    stones.forEach((stone, index) => {
      const wobble = Math.sin(time * 0.34 + stone.phase) * 0.055;
      dummy.position.set(
        stone.x + wobble + sceneState.pointerX * 0.12 * stone.drift,
        0.015 + Math.sin(time * 0.6 + stone.phase) * 0.006,
        stone.z + scrollShift * stone.drift,
      );
      dummy.rotation.set(
        stone.phase + scrollShift * 0.28 * stone.drift,
        stone.phase * 0.5 + sceneState.scrollVelocity * 0.5,
        stone.phase * 0.25 + wobble,
      );
      dummy.scale.setScalar(stone.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.02, 0]} material={material} frustumCulled={false}>
        <planeGeometry args={[22, 16]} />
      </mesh>
      <instancedMesh
        ref={stonesRef}
        args={[stoneGeometry, stoneMaterial, stones.length]}
        frustumCulled={false}
      />
      <ambientLight intensity={0.24} color="#b9a27d" />
      <directionalLight position={[3.5, 7, 4]} intensity={0.62} color="#d7c6a4" />
      <pointLight position={[-4, 3, -2]} intensity={0.24} distance={14} color="#77736d" />
    </group>
  );
}

const waterVertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const waterFragmentShader = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uTime;
  uniform vec2 uPointer;
  uniform vec2 uPointerVel;
  uniform float uScroll;
  uniform float uProgress;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    vec2 pointer = vec2((uPointer.x + 1.0) * 0.5, (uPointer.y + 1.0) * 0.5);
    vec2 delta = uv - pointer;
    float distanceToPointer = length(delta);
    float ripple = sin(distanceToPointer * 48.0 - uTime * 3.4) *
                   exp(-distanceToPointer * 6.6) *
                   (0.35 + min(length(uPointerVel), 1.5) * 1.15);
    vec2 direction = delta / max(distanceToPointer, 0.001);
    uv += direction * ripple * 0.007;
    uv += vec2(uProgress * 0.055, uScroll * 0.045);

    vec3 aggregate = texture2D(uMap, uv).rgb;

    float caustic = sin(uv.x * 27.0 + uv.y * 15.0 + uTime * 0.62) *
                    sin(uv.x * 12.0 - uv.y * 21.0 - uTime * 0.41);
    aggregate += vec3(0.16, 0.145, 0.115) * caustic * 0.038;

    float sheen = pow(0.5 + 0.5 * sin((uv.x + uv.y) * 34.0 + uTime * 0.85), 5.0);
    aggregate += vec3(0.2, 0.18, 0.14) * sheen * 0.022;

    float depth = smoothstep(0.0, 0.62, distance(vUv, vec2(0.55, 0.52)));
    aggregate *= 1.0 - depth * 0.32;

    gl_FragColor = vec4(aggregate, 1.0);
  }
`;
