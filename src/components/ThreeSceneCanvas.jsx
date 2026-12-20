import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeSceneCanvas({ scrollProgress = 0 }) {
  const mountRef = useRef(null);
  const scrollRef = useRef(scrollProgress);
  scrollRef.current = scrollProgress;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060a14, 0.035);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.set(0, 0.6, 7.5);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      container.innerHTML = "";
      container.appendChild(renderer.domElement);
    } catch {
      return;
    }

    // 1. Cyber Hologram Core (Wireframe Icosahedron + Inner Glowing Core like Reference Frame 2)
    const holoGroup = new THREE.Group();
    holoGroup.position.set(2.4, 0.3, 0);
    scene.add(holoGroup);

    const outerGeo = new THREE.IcosahedronGeometry(1.75, 2);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x0bd98b,
      wireframe: true,
      transparent: true,
      opacity: 0.38,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    holoGroup.add(outerMesh);

    const innerGeo = new THREE.OctahedronGeometry(1.05, 1);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x08c8f8,
      wireframe: true,
      transparent: true,
      opacity: 0.65,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    holoGroup.add(innerMesh);

    // Orbiting Tech Rings
    const ringGeo = new THREE.TorusGeometry(2.35, 0.015, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x0bd98b,
      transparent: true,
      opacity: 0.5,
    });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI / 2.6;
    holoGroup.add(ring1);

    const ring2 = new THREE.Mesh(
      ringGeo,
      new THREE.MeshBasicMaterial({
        color: 0x08c8f8,
        transparent: true,
        opacity: 0.35,
      })
    );
    ring2.rotation.y = Math.PI / 3;
    holoGroup.add(ring2);

    // 2. 3D Cyber Floor Grid (Matching Reference Frame 1 & 3)
    const gridHelper = new THREE.GridHelper(40, 40, 0x0bd98b, 0x0e2a2f);
    gridHelper.position.y = -2.8;
    scene.add(gridHelper);

    // 3. Floating 3D Data Nodes / Particles
    const particleCount = 420;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 18;
    }
    const partGeo = new THREE.BufferGeometry();
    partGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const partMat = new THREE.PointsMaterial({
      color: 0x08c8f8,
      size: 0.06,
      transparent: true,
      opacity: 0.75,
    });
    const particles = new THREE.Points(partGeo, partMat);
    scene.add(particles);

    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 1.2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 1.2;
    };
    window.addEventListener("mousemove", handleMouseMove);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let frameId;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const sp = scrollRef.current || 0;

      outerMesh.rotation.y = t * 0.28 + sp * 3;
      outerMesh.rotation.x = t * 0.14;
      innerMesh.rotation.y = -t * 0.45;
      innerMesh.rotation.z = t * 0.22;
      ring1.rotation.z = t * 0.35;
      ring2.rotation.x = -t * 0.25;

      holoGroup.position.y = Math.sin(t * 1.2) * 0.22 + 0.3;
      holoGroup.position.x = 2.2 - sp * 1.8;

      particles.rotation.y = t * 0.04 + sp * 0.8;
      gridHelper.position.z = (t * 0.8) % 1;

      camera.position.x += (mouseX * 0.9 - camera.position.x) * 0.05;
      camera.position.y += (-mouseY * 0.6 + 0.6 - camera.position.y) * 0.05;
      camera.position.z = 7.5 - Math.min(sp * 2.5, 2.2);
      camera.lookAt(0.6, 0, 0);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-85"
    />
  );
}