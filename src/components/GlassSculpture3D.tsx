import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface GlassSculpture3DProps {
  variant: 'pie' | 'planter';
}

export function GlassSculpture3D({ variant }: GlassSculpture3DProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    const width = host.clientWidth || 360;
    const height = host.clientHeight || 320;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 2.3, 5.4);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    host.appendChild(renderer.domElement);

    // Soft studio lighting matching Kenter's translucent purple glass renders
    const ambient = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(3.5, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xd2bdfc, 22, 20);
    rimLight.position.set(-3.5, 2.5, 3);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0x9376dc, 18, 20);
    fillLight.position.set(3, -2, 3.5);
    scene.add(fillLight);

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xc8a8ff,
      emissive: 0x5b3ea6,
      emissiveIntensity: 0.22,
      roughness: 0.14,
      metalness: 0.08,
      transmission: 0.45,
      thickness: 1.2,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      transparent: true,
      opacity: 0.88,
    });

    const group = new THREE.Group();
    scene.add(group);

    const disposables: { dispose: () => void }[] = [glassMat];

    if (variant === 'pie') {
      // Kenter Split 1: Translucent purple 3D pie chart with exploded slice
      const mainArc = Math.PI * 1.48;
      const mainShape = new THREE.Shape();
      mainShape.moveTo(0, 0);
      mainShape.absarc(0, 0, 1.65, 0, mainArc, false);
      mainShape.lineTo(0, 0);

      const mainGeo = new THREE.ExtrudeGeometry(mainShape, {
        depth: 0.42,
        bevelEnabled: true,
        bevelThickness: 0.06,
        bevelSize: 0.05,
        bevelSegments: 4,
        curveSegments: 48,
      });
      mainGeo.rotateX(-Math.PI / 2);
      mainGeo.translate(0, -0.2, 0);
      disposables.push(mainGeo);

      const mainMesh = new THREE.Mesh(mainGeo, glassMat);
      group.add(mainMesh);

      const sliceShape = new THREE.Shape();
      sliceShape.moveTo(0, 0);
      sliceShape.absarc(0, 0, 1.65, mainArc + 0.08, Math.PI * 2 - 0.08, false);
      sliceShape.lineTo(0, 0);

      const sliceGeo = new THREE.ExtrudeGeometry(sliceShape, {
        depth: 0.42,
        bevelEnabled: true,
        bevelThickness: 0.06,
        bevelSize: 0.05,
        bevelSegments: 4,
        curveSegments: 32,
      });
      sliceGeo.rotateX(-Math.PI / 2);
      sliceGeo.translate(0.28, -0.14, 0.24);
      disposables.push(sliceGeo);

      const sliceMesh = new THREE.Mesh(sliceGeo, glassMat);
      group.add(sliceMesh);
    } else {
      // Kenter Split 2: Translucent purple cylindrical planter with two sprouting leaves
      const baseGeo = new THREE.CylinderGeometry(1.38, 1.38, 0.92, 48, 1, false);
      baseGeo.translate(0, -0.45, 0);
      disposables.push(baseGeo);
      group.add(new THREE.Mesh(baseGeo, glassMat));

      const rimGeo = new THREE.TorusGeometry(1.32, 0.14, 20, 48);
      rimGeo.rotateX(Math.PI / 2);
      rimGeo.translate(0, 0.02, 0);
      disposables.push(rimGeo);
      group.add(new THREE.Mesh(rimGeo, glassMat));

      const stemGeo = new THREE.CylinderGeometry(0.055, 0.075, 1.15, 16);
      stemGeo.translate(0, 0.5, 0);
      disposables.push(stemGeo);
      group.add(new THREE.Mesh(stemGeo, glassMat));

      const leafShape = new THREE.Shape();
      leafShape.moveTo(0, 0);
      leafShape.quadraticCurveTo(0.42, 0.55, 0.95, 0.35);
      leafShape.quadraticCurveTo(0.55, -0.12, 0, 0);

      const leafGeo = new THREE.ExtrudeGeometry(leafShape, {
        depth: 0.06,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.02,
        bevelSegments: 3,
      });
      disposables.push(leafGeo);

      const rightLeaf = new THREE.Mesh(leafGeo, glassMat);
      rightLeaf.position.set(0, 0.92, -0.03);
      rightLeaf.rotation.z = 0.22;
      rightLeaf.rotation.y = -0.25;
      group.add(rightLeaf);

      const leftLeaf = new THREE.Mesh(leafGeo, glassMat);
      leftLeaf.position.set(0, 0.92, 0.03);
      leftLeaf.rotation.y = Math.PI + 0.25;
      leftLeaf.rotation.z = 0.22;
      group.add(leftLeaf);
    }

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth || 360;
      const h = host.clientHeight || 320;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    window.addEventListener('resize', onResize);
    const resizeObs = 'ResizeObserver' in window ? new ResizeObserver(onResize) : null;
    resizeObs?.observe(host);

    const clock = new THREE.Clock();
    let raf = 0;

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      group.rotation.y = Math.sin(t * 0.45) * 0.25 + pointer.x * 0.35;
      group.rotation.x = Math.cos(t * 0.35) * 0.06 - pointer.y * 0.15;
      group.position.y = Math.sin(t * 1.1) * 0.08;

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      resizeObs?.disconnect();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [variant]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="mx-auto h-[270px] w-full max-w-[380px] sm:h-[330px]"
    />
  );
}
