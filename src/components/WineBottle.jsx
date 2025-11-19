import { useRef, useEffect } from 'react';
import { useGLTF, Environment } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function WineBottle({ scrollProgress }) {
  const bottleRef = useRef();
  const { scene } = useGLTF('/wine_bottle.glb');

  useEffect(() => {
    // Apply PBR materials to the bottle
    scene.traverse((child) => {
      if (child.isMesh) {
        // Enhanced glass material for the bottle
        if (child.name.toLowerCase().includes('bottle') ||
            child.name.toLowerCase().includes('glass')) {
          child.material = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color(0x1a3a1a),
            metalness: 0.1,
            roughness: 0.05,
            transmission: 0.9,
            thickness: 0.5,
            envMapIntensity: 1.5,
            clearcoat: 1,
            clearcoatRoughness: 0.1,
            ior: 1.5,
          });
        }
        // Cork material
        else if (child.name.toLowerCase().includes('cork')) {
          child.material = new THREE.MeshStandardMaterial({
            color: new THREE.Color(0x8b7355),
            roughness: 0.9,
            metalness: 0,
          });
        }
        // Label material
        else if (child.name.toLowerCase().includes('label')) {
          child.material = new THREE.MeshStandardMaterial({
            color: new THREE.Color(0xf5e6d3),
            roughness: 0.6,
            metalness: 0.2,
          });
        }
        // Default material for other parts
        else {
          if (!child.material.envMapIntensity) {
            child.material.envMapIntensity = 1.2;
          }
        }

        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [scene]);

  useFrame(() => {
    if (!bottleRef.current) return;

    // Section-based animations
    const progress = scrollProgress;

    // Section 1: Hero (0-0.16) - Subtle rotation and scale
    if (progress < 0.16) {
      const sectionProgress = progress / 0.16;
      bottleRef.current.rotation.y = Math.PI * 0.1 * sectionProgress;
      bottleRef.current.scale.setScalar(0.7 + sectionProgress * 0.15);
      bottleRef.current.position.set(0, 0, 0);
    }
    // Section 2: Heritage (0.16-0.33) - Rotate 180° to show back
    else if (progress < 0.33) {
      const sectionProgress = (progress - 0.16) / 0.17;
      bottleRef.current.rotation.y = Math.PI * 0.1 + Math.PI * sectionProgress;
      bottleRef.current.scale.setScalar(0.85);
      bottleRef.current.position.set(0.5, 0, 0);
    }
    // Section 3: Craftsmanship (0.33-0.5) - Tilt and zoom
    else if (progress < 0.5) {
      const sectionProgress = (progress - 0.33) / 0.17;
      bottleRef.current.rotation.y = Math.PI * 1.1 + Math.PI * 0.2 * sectionProgress;
      bottleRef.current.rotation.z = -Math.PI * 0.1 * sectionProgress;
      bottleRef.current.scale.setScalar(0.85 + sectionProgress * 0.25);
      bottleRef.current.position.set(0.5 - sectionProgress * 0.3, 0.2 * sectionProgress, 0);
    }
    // Section 4: Tasting Notes (0.5-0.66) - Center and elegant pose
    else if (progress < 0.66) {
      const sectionProgress = (progress - 0.5) / 0.16;
      bottleRef.current.rotation.y = Math.PI * 1.3 + Math.PI * 0.3 * sectionProgress;
      bottleRef.current.rotation.z = -Math.PI * 0.1 + Math.PI * 0.1 * sectionProgress;
      bottleRef.current.scale.setScalar(1.1 - sectionProgress * 0.15);
      bottleRef.current.position.set(0.2, 0.2 - sectionProgress * 0.2, 0);
    }
    // Section 5: Awards (0.66-0.83) - Spotlight rotation
    else if (progress < 0.83) {
      const sectionProgress = (progress - 0.66) / 0.17;
      bottleRef.current.rotation.y = Math.PI * 1.6 + Math.PI * 0.4 * sectionProgress;
      bottleRef.current.rotation.z = 0;
      bottleRef.current.scale.setScalar(0.95);
      bottleRef.current.position.set(-0.3, 0, 0);
    }
    // Section 6: CTA (0.83-1) - Return to center
    else {
      const sectionProgress = (progress - 0.83) / 0.17;
      bottleRef.current.rotation.y = Math.PI * 2 + Math.PI * 0.2 * sectionProgress;
      bottleRef.current.rotation.z = 0;
      bottleRef.current.scale.setScalar(0.95 - sectionProgress * 0.1);
      bottleRef.current.position.set(-0.3 + sectionProgress * 0.3, 0, 0);
    }
  });

  return (
    <group ref={bottleRef}>
      <primitive object={scene} />
      <Environment preset="studio" />
    </group>
  );
}

// Preload the model
useGLTF.preload('/wine_bottle.glb');
