import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { FALLBACK_AVATAR_IMAGE } from "@/data/content";

// Station camera & avatar pose presets corresponding to the 6 scroll stations:
// 0: Hero (wave), 1: About (idle), 2: Skills (point), 3: Projects (typing), 4: Experience (walk), 5: Contact (thumbsUp)
const STATION_CONFIGS = [
  {
    name: "HERO // WAVE",
    pose: "wave",
    camPos: [0, 1.35, 5.2],
    lookAt: [-0.8, 1.1, 0],
    avatarPos: [1.55, -0.85, 0],
    accentHex: 0x22d3ee,
  },
  {
    name: "ABOUT & VIZPRO // IDLE",
    pose: "idle",
    camPos: [-0.4, 1.4, 4.8],
    lookAt: [-0.6, 1.1, 0],
    avatarPos: [1.4, -0.85, 0.2],
    accentHex: 0x10b981,
  },
  {
    name: "SKILLS // POINT",
    pose: "point",
    camPos: [0.3, 1.5, 5.4],
    lookAt: [-0.5, 1.2, 0],
    avatarPos: [1.6, -0.85, -0.1],
    accentHex: 0x22d3ee,
  },
  {
    name: "PROJECTS // TYPING",
    pose: "typing",
    camPos: [0, 1.65, 4.9],
    lookAt: [-0.6, 1.0, 0],
    avatarPos: [1.5, -0.85, 0.3],
    accentHex: 0x38bdf8,
  },
  {
    name: "EXPERIENCE // WALK",
    pose: "walk",
    camPos: [-0.2, 1.4, 5.3],
    lookAt: [-0.6, 1.1, 0],
    avatarPos: [1.55, -0.85, 0],
    accentHex: 0x10b981,
  },
  {
    name: "CONTACT // THUMBS-UP",
    pose: "thumbsUp",
    camPos: [0, 1.35, 4.6],
    lookAt: [-0.5, 1.15, 0],
    avatarPos: [1.4, -0.85, 0.35],
    accentHex: 0xf59e0b,
  },
];

const FUN_REACTIONS = [
  { id: "spin", label: "⚡ 360° Cyber Spin!" },
  { id: "jump", label: "🚀 Founder Power Jump!" },
  { id: "thumbsUp", label: "👍 VizPro Ready — Thumbs Up!" },
  { id: "wave", label: "👋 Assalam-o-Alaikum from Lahore!" },
];

export default function Interactive3DAvatarCanvas({
  activeStation = 0,
  forceThumbsUp = false,
  lightMode = false,
  onAvatarClickReaction,
}) {
  const mountRef = useRef(null);
  const stationRef = useRef(activeStation);
  stationRef.current = activeStation;

  const thumbsUpRef = useRef(forceThumbsUp);
  thumbsUpRef.current = forceThumbsUp;

  const funActionRef = useRef({ type: null, until: 0 });
  const [webglSupported, setWebglSupported] = useState(true);
  const [loadProgress, setLoadProgress] = useState(15);
  const [funBubble, setFunBubble] = useState("");

  useEffect(() => {
    const timer1 = setTimeout(() => setLoadProgress(65), 120);
    const timer2 = setTimeout(() => setLoadProgress(100), 320);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Respect prefers-reduced-motion
    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setWebglSupported(false);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); // Capped at 2 per spec
      container.innerHTML = "";
      container.appendChild(renderer.domElement);
    } catch {
      setWebglSupported(false);
      return;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(lightMode ? 0xf1f5f9 : 0x0b1020, 0.045);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 80);
    camera.position.set(0, 1.35, 5.2);

    // Studio & Control-Room Lighting
    const ambient = new THREE.AmbientLight(0xffffff, lightMode ? 1.1 : 0.75);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0x22d3ee, 1.8);
    keyLight.position.set(3, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x10b981, 1.5);
    rimLight.position.set(-3, 3, -2);
    scene.add(rimLight);

    // Control Room Cyber Grid Floor
    const grid = new THREE.GridHelper(
      36,
      36,
      0x22d3ee,
      lightMode ? 0xcbd5e1 : 0x1e293b
    );
    grid.position.y = -0.85;
    scene.add(grid);

    // =========================================================================
    // RIGGED PROCEDURAL 3D AVATAR (Tayyaba Adnan — Stylized Executive Architect)
    // Ready to be swapped with /public/models/avatar.glb when provided
    // =========================================================================
    const avatarRoot = new THREE.Group();
    avatarRoot.position.set(1.55, -0.85, 0);
    scene.add(avatarRoot);

    // Glowing Platform Pedestal under Avatar
    const baseGeo = new THREE.CylinderGeometry(0.95, 1.1, 0.08, 32);
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      emissive: 0x22d3ee,
      emissiveIntensity: 0.35,
      metalness: 0.8,
      roughness: 0.2,
    });
    const pedestal = new THREE.Mesh(baseGeo, baseMat);
    pedestal.position.y = 0.04;
    avatarRoot.add(pedestal);

    // Orbiting Neon Ring around Pedestal
    const ringGeo = new THREE.TorusGeometry(1.15, 0.02, 16, 64);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    const holoRing = new THREE.Mesh(ringGeo, ringMat);
    holoRing.rotation.x = Math.PI / 2;
    holoRing.position.y = 0.12;
    avatarRoot.add(holoRing);

    // Legs
    const legMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.5,
    });
    const leftLeg = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.11, 0.55, 8, 16),
      legMat
    );
    leftLeg.position.set(-0.16, 0.45, 0);
    avatarRoot.add(leftLeg);

    const rightLeg = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.11, 0.55, 8, 16),
      legMat
    );
    rightLeg.position.set(0.16, 0.45, 0);
    avatarRoot.add(rightLeg);

    // Torso (Executive Emerald/Navy Blazer)
    const torsoMat = new THREE.MeshStandardMaterial({
      color: 0x0d9488,
      metalness: 0.25,
      roughness: 0.4,
    });
    const torso = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.28, 0.55, 12, 24),
      torsoMat
    );
    torso.position.set(0, 1.12, 0);
    avatarRoot.add(torso);

    // Glowing ID Badge on Blazer ("VIZPRO MD")
    const badgeMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.09, 0.04),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee })
    );
    badgeMesh.position.set(0.12, 1.24, 0.26);
    avatarRoot.add(badgeMesh);

    // Head Group (Follows Cursor!)
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.72, 0);
    avatarRoot.add(headGroup);

    // Modest Headscarf / Hijab Outer Shell
    const scarfMat = new THREE.MeshStandardMaterial({
      color: 0x115e59,
      roughness: 0.35,
    });
    const scarfMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.29, 24, 24),
      scarfMat
    );
    headGroup.add(scarfMesh);

    // Stylized Face
    const faceMat = new THREE.MeshStandardMaterial({
      color: 0xfde68a,
      roughness: 0.45,
    });
    const faceMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.23, 24, 24),
      faceMat
    );
    faceMesh.position.set(0, -0.01, 0.08);
    headGroup.add(faceMesh);

    // Eyes (Track Cursor)
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
    const leftEye = new THREE.Mesh(
      new THREE.SphereGeometry(0.032, 12, 12),
      eyeMat
    );
    leftEye.position.set(-0.08, 0.03, 0.29);
    headGroup.add(leftEye);

    const rightEye = new THREE.Mesh(
      new THREE.SphereGeometry(0.032, 12, 12),
      eyeMat
    );
    rightEye.position.set(0.08, 0.03, 0.29);
    headGroup.add(rightEye);

    // Futuristic Hologram Glasses / Visor Rim
    const glassesMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.55,
    });
    const glasses = new THREE.Mesh(
      new THREE.BoxGeometry(0.34, 0.08, 0.04),
      glassesMat
    );
    glasses.position.set(0, 0.03, 0.3);
    headGroup.add(glasses);

    // Articulated Left & Right Arms (Pivots at Shoulders for Wave, Point, Typing, Thumbs-Up)
    const leftArmPivot = new THREE.Group();
    leftArmPivot.position.set(-0.36, 1.36, 0);
    avatarRoot.add(leftArmPivot);

    const armGeo = new THREE.CapsuleGeometry(0.085, 0.45, 8, 16);
    const leftArmMesh = new THREE.Mesh(armGeo, torsoMat);
    leftArmMesh.position.set(0, -0.22, 0);
    leftArmPivot.add(leftArmMesh);

    const rightArmPivot = new THREE.Group();
    rightArmPivot.position.set(0.36, 1.36, 0);
    avatarRoot.add(rightArmPivot);

    const rightArmMesh = new THREE.Mesh(armGeo, torsoMat);
    rightArmMesh.position.set(0, -0.22, 0);
    rightArmPivot.add(rightArmMesh);

    // Golden Thumbs-Up / Hand Indicator on Right Hand
    const rightHand = new THREE.Mesh(
      new THREE.SphereGeometry(0.095, 16, 16),
      new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.4,
      })
    );
    rightHand.position.set(0, -0.48, 0);
    rightArmPivot.add(rightHand);

    // Holographic Laptop Console (Appears during Station 4: TYPING)
    const holoDesk = new THREE.Group();
    holoDesk.position.set(0, 0.95, 0.55);
    avatarRoot.add(holoDesk);

    const screenMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.75, 0.42),
      new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.45,
      })
    );
    screenMesh.rotation.x = -0.25;
    holoDesk.add(screenMesh);

    // Orbiting 3D Skill Cubes around Avatar (Station 3: SKILLS)
    const skillNodesGroup = new THREE.Group();
    skillNodesGroup.position.set(0, 1.35, 0);
    avatarRoot.add(skillNodesGroup);

    const nodeColors = [0x22d3ee, 0x10b981, 0xf59e0b, 0x38bdf8, 0xa855f7, 0xec4899];
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const nodeMesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.12, 0),
        new THREE.MeshStandardMaterial({
          color: nodeColors[i],
          emissive: nodeColors[i],
          emissiveIntensity: 0.5,
          wireframe: true,
        })
      );
      nodeMesh.position.set(Math.cos(angle) * 1.15, Math.sin(angle * 2) * 0.25, Math.sin(angle) * 1.15);
      skillNodesGroup.add(nodeMesh);
    }

    // Background Floating Star/Data Field
    const partCount = 260;
    const posArr = new Float32Array(partCount * 3);
    for (let i = 0; i < partCount; i++) {
      posArr[i * 3] = (Math.random() - 0.5) * 22;
      posArr[i * 3 + 1] = Math.random() * 10 - 1;
      posArr[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    const partGeo = new THREE.BufferGeometry();
    partGeo.setAttribute("position", new THREE.BufferAttribute(posArr, 3));
    const particles = new THREE.Points(
      partGeo,
      new THREE.PointsMaterial({
        color: 0x22d3ee,
        size: 0.05,
        transparent: true,
        opacity: 0.65,
      })
    );
    scene.add(particles);

    // Cursor Tracking State
    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const idx = Math.min(
        STATION_CONFIGS.length - 1,
        Math.max(0, stationRef.current || 0)
      );
      const cfg = STATION_CONFIGS[idx];
      const now = performance.now();
      const activeFun =
        funActionRef.current.until > now ? funActionRef.current.type : null;

      const activePose = thumbsUpRef.current
        ? "thumbsUp"
        : activeFun || cfg.pose;

      // Smooth Camera Station Transition
      camera.position.x += (cfg.camPos[0] - camera.position.x) * 0.05;
      camera.position.y += (cfg.camPos[1] - camera.position.y) * 0.05;
      camera.position.z += (cfg.camPos[2] - camera.position.z) * 0.05;
      camera.lookAt(avatarRoot.position.x, 0.25, avatarRoot.position.z);

      // Avatar Position & Breathing
      avatarRoot.position.x += (cfg.avatarPos[0] - avatarRoot.position.x) * 0.06;
      avatarRoot.position.z += (cfg.avatarPos[2] - avatarRoot.position.z) * 0.06;

      // Subtle Cursor Head & Eye Tracking
      headGroup.rotation.y += (pointerX * 0.45 - headGroup.rotation.y) * 0.1;
      headGroup.rotation.x += (-pointerY * 0.25 - headGroup.rotation.x) * 0.1;

      // Orbiting Skill Nodes & Pedestal Ring
      skillNodesGroup.rotation.y = t * 0.65;
      skillNodesGroup.scale.setScalar(idx === 2 ? 1.15 : 0.75);
      holoRing.rotation.z = t * 0.8;
      ringMat.color.setHex(cfg.accentHex);

      // Show Holographic Laptop Desk most prominently during Station 3 (Projects / Typing)
      holoDesk.visible = activePose === "typing";

      // Reset base transforms before applying station pose
      leftLeg.rotation.x = 0;
      rightLeg.rotation.x = 0;

      if (activeFun === "spin") {
        avatarRoot.rotation.y += 0.18;
        avatarRoot.position.y = -0.85 + Math.abs(Math.sin(t * 8)) * 0.35;
      } else if (activeFun === "jump") {
        avatarRoot.rotation.y += (-0.35 - avatarRoot.rotation.y) * 0.1;
        avatarRoot.position.y = -0.85 + Math.abs(Math.sin(t * 10)) * 0.55;
        rightArmPivot.rotation.z = 2.6;
        leftArmPivot.rotation.z = -2.6;
      } else {
        avatarRoot.rotation.y += (-0.35 - avatarRoot.rotation.y) * 0.08;
        avatarRoot.position.y = -0.85 + Math.sin(t * 2.4) * 0.04;

        // Pose-Specific Articulation
        if (activePose === "wave") {
          // Station 1: Hero Wave
          rightArmPivot.rotation.z = 2.35 + Math.sin(t * 7) * 0.35;
          rightArmPivot.rotation.x = -0.3;
          leftArmPivot.rotation.z = -0.2;
          leftArmPivot.rotation.x = 0;
        } else if (activePose === "idle") {
          // Station 2: About Idle Breathing
          rightArmPivot.rotation.z = 0.2 + Math.sin(t * 2) * 0.06;
          rightArmPivot.rotation.x = 0;
          leftArmPivot.rotation.z = -0.2 - Math.sin(t * 2) * 0.06;
          leftArmPivot.rotation.x = 0;
        } else if (activePose === "point") {
          // Station 3: Pointing at Floating Skills
          rightArmPivot.rotation.x = -1.35;
          rightArmPivot.rotation.z = 0.4 + Math.sin(t * 3.5) * 0.12;
          leftArmPivot.rotation.z = -0.25;
          leftArmPivot.rotation.x = 0;
        } else if (activePose === "typing") {
          // Station 4: Typing on Holographic Console
          rightArmPivot.rotation.x = -1.15 + Math.sin(t * 14) * 0.12;
          rightArmPivot.rotation.z = 0.15;
          leftArmPivot.rotation.x = -1.15 + Math.cos(t * 14) * 0.12;
          leftArmPivot.rotation.z = -0.15;
        } else if (activePose === "walk") {
          // Station 5: Experience Timeline Walk Cycle
          const walkCycle = Math.sin(t * 5.5);
          leftLeg.rotation.x = walkCycle * 0.45;
          rightLeg.rotation.x = -walkCycle * 0.45;
          rightArmPivot.rotation.x = walkCycle * 0.4;
          rightArmPivot.rotation.z = 0.15;
          leftArmPivot.rotation.x = -walkCycle * 0.4;
          leftArmPivot.rotation.z = -0.15;
        } else if (activePose === "thumbsUp") {
          // Station 6 / Contact Submit: Thumbs Up!
          rightArmPivot.rotation.x = -1.55;
          rightArmPivot.rotation.z = 0.25 + Math.sin(t * 4) * 0.08;
          leftArmPivot.rotation.z = -0.35;
          leftArmPivot.rotation.x = 0;
        }
      }

      particles.rotation.y = t * 0.03;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, [lightMode]);

  const handleAvatarClick = () => {
    const pick =
      FUN_REACTIONS[Math.floor(Math.random() * FUN_REACTIONS.length)];
    funActionRef.current = {
      type: pick.id,
      until: performance.now() + 2600,
    };
    setFunBubble(pick.label);
    if (onAvatarClickReaction) onAvatarClickReaction(pick.label);
    setTimeout(() => setFunBubble(""), 2600);
  };

  const currentCfg =
    STATION_CONFIGS[
      Math.min(STATION_CONFIGS.length - 1, Math.max(0, activeStation))
    ];

  return (
    <>
      {/* Loading Progress Skeleton */}
      {loadProgress < 100 && (
        <div className="absolute right-6 top-20 z-50 rounded-2xl border border-primary/40 bg-card/90 px-4 py-2.5 text-xs font-mono text-primary shadow-lg backdrop-blur">
          Loading 3D Control-Room & Avatar... {loadProgress}%
        </div>
      )}

      {/* WebGL Canvas OR Accessible Static Fallback */}
      {webglSupported ? (
        <div
          ref={mountRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 grid place-items-center"
        >
          <img
            src={FALLBACK_AVATAR_IMAGE}
            alt="Tayyaba Adnan 3D Avatar Fallback"
            className="h-72 w-72 rounded-full border-4 border-primary object-cover shadow-2xl"
          />
        </div>
      )}

      {/* Interactive Click Hotspot over the 3D Avatar + Live Pose HUD */}
      <div className="absolute bottom-1 inset-x-1 z-30 text-left [&>button]:w-full [&>button]:justify-center [&>button]:text-[9px] flex flex-col items-end gap-2">
        {funBubble && (
          <div className="animate-bounce rounded-2xl border border-primary bg-card px-4 py-2 text-xs font-bold text-primary shadow-xl">
            {funBubble}
          </div>
        )}

        <button
          type="button"
          onClick={handleAvatarClick}
          aria-label="Trigger fun 3D avatar animation"
          className="group flex items-center gap-2.5 rounded-2xl border border-primary/50 bg-card/90 px-4 py-2.5 text-xs font-mono font-bold text-foreground shadow-[0_0_25px_rgba(34,211,238,0.2)] backdrop-blur hover:border-primary transition"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-primary animate-pulse" />
          <span>AVATAR POSE: {forceThumbsUp ? "THUMBS-UP 👍" : currentCfg.name}</span>
          <span className="rounded-lg bg-primary/20 px-2 py-0.5 text-[10px] text-primary group-hover:bg-primary group-hover:text-primary-foreground transition">
            Click Avatar to Animate
          </span>
        </button>
      </div>
    </>
  );
}