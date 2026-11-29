'use client';

import { useEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneState } from '@/lib/sceneState';
import { createSmokeTexture } from './textures';

/**
 * Screen-space smoke: the frame is rendered once into a target, then a cheap
 * full-screen pass bends it with a drifting smoke field. Pointer and scroll
 * energy feed the distortion, so the effect behaves like a shallow water haze.
 */
export function SmokeVeil({ reducedMotion }: { reducedMotion: boolean }) {
  const { gl, scene, camera, size } = useThree();

  const target = useMemo(() => {
    const renderTarget = new THREE.WebGLRenderTarget(1, 1, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      depthBuffer: true,
      stencilBuffer: false,
    });
    renderTarget.texture.generateMipmaps = false;
    return renderTarget;
  }, []);

  const smoke = useMemo(() => createSmokeTexture(), []);
  const quadScene = useMemo(() => new THREE.Scene(), []);
  const quadCamera = useMemo(() => new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), []);
  const geometry = useMemo(() => new THREE.PlaneGeometry(2, 2), []);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          tScene: { value: target.texture },
          uSmoke: { value: smoke },
          uTime: { value: 0 },
          uPointer: { value: new THREE.Vector2(0, 0.3) },
          uPointerVel: { value: new THREE.Vector2(0, 0) },
          uScroll: { value: 0 },
          uEnergy: { value: 0.3 },
          uAspect: { value: 1 },
        },
        vertexShader: smokeVertexShader,
        fragmentShader: smokeFragmentShader,
        depthTest: false,
        depthWrite: false,
        toneMapped: false,
      }),
    [smoke, target],
  );

  const quad = useMemo(() => new THREE.Mesh(geometry, material), [geometry, material]);

  useEffect(() => {
    quadScene.add(quad);
    return () => {
      quadScene.remove(quad);
    };
  }, [quad, quadScene]);

  useEffect(() => {
    const dpr = gl.getPixelRatio();
    target.setSize(
      Math.max(1, Math.floor(size.width * dpr)),
      Math.max(1, Math.floor(size.height * dpr)),
    );
    material.uniforms.uAspect.value = size.width / Math.max(size.height, 1);
  }, [gl, material, size.height, size.width, target]);

  useEffect(
    () => () => {
      target.dispose();
      smoke.dispose();
      geometry.dispose();
      material.dispose();
    },
    [geometry, material, smoke, target],
  );

  useFrame(({ clock }, delta) => {
    const uniforms = material.uniforms;

    if (reducedMotion) {
      uniforms.uTime.value = 0;
      uniforms.uPointer.value.set(0, 0.3);
      uniforms.uPointerVel.value.set(0, 0);
      uniforms.uScroll.value = 0;
      uniforms.uEnergy.value = 0.22;
    } else {
      uniforms.uTime.value = clock.elapsedTime;
      (uniforms.uPointer.value as THREE.Vector2).set(sceneState.pointerX, sceneState.pointerY);
      (uniforms.uPointerVel.value as THREE.Vector2).set(sceneState.pointerVX, sceneState.pointerVY);
      uniforms.uScroll.value +=
        (Math.min(sceneState.scrollVelocity, 1) - uniforms.uScroll.value) * Math.min(1, delta * 5);
      const pointerSpeed = Math.min(1, Math.hypot(sceneState.pointerVX, sceneState.pointerVY) * 1.4);
      const desired = 0.26 + pointerSpeed * 0.45 + Math.min(sceneState.scrollVelocity, 1) * 0.28;
      uniforms.uEnergy.value += (desired - uniforms.uEnergy.value) * Math.min(1, delta * 4);
    }

    gl.setRenderTarget(target);
    gl.render(scene, camera);
    gl.setRenderTarget(null);
    gl.render(quadScene, quadCamera);
  }, 1);

  return null;
}

const smokeVertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const smokeFragmentShader = /* glsl */ `
  uniform sampler2D tScene;
  uniform sampler2D uSmoke;
  uniform float uTime;
  uniform vec2 uPointer;
  uniform vec2 uPointerVel;
  uniform float uScroll;
  uniform float uEnergy;
  uniform float uAspect;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    vec2 p = vec2(uv.x * uAspect, uv.y);
    vec2 pointer = vec2((uPointer.x + 1.0) * 0.5 * uAspect, (uPointer.y + 1.0) * 0.5);
    vec2 delta = p - pointer;
    float distanceToPointer = length(delta);
    vec2 direction = delta / max(distanceToPointer, 0.001);
    float speed = min(length(uPointerVel), 1.5);

    float ring = sin(distanceToPointer * 26.0 - uTime * 3.2) *
                 exp(-distanceToPointer * 5.4) *
                 (0.3 + speed * 1.2);
    vec2 ripple = direction * ring * 0.006;

    vec2 flow = vec2(uTime * 0.018 + uScroll * 0.24, -uTime * 0.012);
    float smokeA = texture2D(uSmoke, p * 0.72 + flow).r;
    float smokeB = texture2D(uSmoke, p * 1.05 - flow * 1.35 + vec2(0.37, 0.71)).r;
    vec2 haze = vec2(smokeA - 0.5, smokeB - 0.5) * (0.006 + uEnergy * 0.018);

    vec3 color = texture2D(tScene, clamp(uv + ripple + haze, 0.002, 0.998)).rgb;
    float veil = smoothstep(0.35, 0.86, smokeA) * (0.018 + uEnergy * 0.06);
    color += vec3(0.19, 0.175, 0.15) * veil;

    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;
