"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  useAnimations,
  useFBX,
} from "@react-three/drei";
import * as THREE from "three";

export type ShaderMode = "lit" | "clay" | "wireframe";
export type PortfolioSection =
  | "hero"
  | "work"
  | "about"
  | "experience"
  | "contact";

interface HeroSceneProps {
  shaderMode: ShaderMode;
  paused: boolean;
  activeSection: PortfolioSection;
  scrollProgress: number;
  isDarkTheme: boolean;
}

const MODEL_PATH = "/models/Andarilho_rig_final.fbx";

const SECTION_POSES: Record<
  PortfolioSection,
  {
    rootRotY: number;
    rootPosY: number;
    camZ: number;
    camY: number;
  }
> = {
  hero: {
    rootRotY: -0.22,
    rootPosY: 0.0,
    camZ: 4.9,
    camY: 0.22,
  },
  work: {
    rootRotY: -0.48,
    rootPosY: 0.05,
    camZ: 4.75,
    camY: 0.28,
  },
  about: {
    rootRotY: 0.4,
    rootPosY: -0.02,
    camZ: 4.85,
    camY: 0.2,
  },
  experience: {
    rootRotY: -0.3,
    rootPosY: 0.04,
    camZ: 5.0,
    camY: 0.3,
  },
  contact: {
    rootRotY: 0.0,
    rootPosY: 0.02,
    camZ: 4.65,
    camY: 0.26,
  },
};

function AndarilhoModel({
  shaderMode,
  paused,
  activeSection,
  scrollProgress,
  isDarkTheme,
}: HeroSceneProps) {
  const fbx = useFBX(MODEL_PATH);
  const rootRef = useRef<THREE.Group>(null);
  const modelContainerRef = useRef<THREE.Group>(null);
  const globalPointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      globalPointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      globalPointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  const { originalMaterials, modelScale, modelOffset } = useMemo(() => {
    const originals = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();

    fbx.position.set(0, 0, 0);
    fbx.rotation.set(0, 0, 0);
    fbx.scale.set(1, 1, 1);
    fbx.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(fbx);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const targetHeight = 2.75;
    const scaleFactor = targetHeight / maxDim;

    fbx.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.frustumCulled = false;

        const mats = Array.isArray(mesh.material)
          ? mesh.material
          : [mesh.material];

        const cleanMats = mats.map((mat) => {
          const src = mat as THREE.MeshPhongMaterial &
            THREE.MeshStandardMaterial;
          if (src?.map) {
            src.map.colorSpace = THREE.SRGBColorSpace;
            src.map.needsUpdate = true;
            return new THREE.MeshStandardMaterial({
              name: src.name,
              map: src.map,
              normalMap: src.normalMap ?? null,
              color: new THREE.Color(0xffffff),
              emissive: new THREE.Color(0x000000),
              roughness: 0.74,
              metalness: 0.04,
              vertexColors: false,
              transparent: false,
              side: THREE.FrontSide,
            });
          }
          return new THREE.MeshStandardMaterial({
            name: src?.name ?? "",
            color: src?.color ? src.color.clone() : new THREE.Color(0xd6d3cd),
            roughness: 0.78,
            metalness: 0.05,
            vertexColors: false,
          });
        });

        const finalMaterial = Array.isArray(mesh.material)
          ? cleanMats
          : cleanMats[0];
        mesh.material = finalMaterial;
        originals.set(mesh, finalMaterial);
      }
    });

    return {
      originalMaterials: originals,
      modelScale: scaleFactor,
      modelOffset: new THREE.Vector3(
        -center.x * scaleFactor,
        -center.y * scaleFactor,
        -center.z * scaleFactor
      ),
    };
  }, [fbx]);

  const { actions, names } = useAnimations(fbx.animations, modelContainerRef);

  useEffect(() => {
    if (!names || names.length === 0) return;

    const preferredName =
      names.find(
        (n) =>
          n.toLowerCase().includes("idle") && !n.toLowerCase().includes("carry")
      ) ??
      names.find((n) => n.toLowerCase().includes("idle")) ??
      names[0];

    const action = actions[preferredName];
    if (!action) return;

    action.reset().fadeIn(0.3).play();
    action.setLoop(THREE.LoopRepeat, Infinity);
    action.paused = paused;

    return () => {
      action.fadeOut(0.2);
    };
  }, [actions, names]);

  useEffect(() => {
    Object.values(actions).forEach((action) => {
      if (action) {
        action.paused = paused;
      }
    });
  }, [actions, paused]);

  const clayMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#d6d3cd",
        roughness: 0.82,
        metalness: 0.05,
      }),
    []
  );

  const wireframeMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: isDarkTheme ? "#60a5fa" : "#2563eb",
        roughness: 0.4,
        metalness: 0.2,
        wireframe: true,
      }),
    [isDarkTheme]
  );

  useEffect(() => {
    originalMaterials.forEach((origMat, mesh) => {
      if (shaderMode === "clay") {
        mesh.material = clayMaterial;
      } else if (shaderMode === "wireframe") {
        mesh.material = wireframeMaterial;
      } else {
        mesh.material = origMat;
      }
    });
  }, [shaderMode, originalMaterials, clayMaterial, wireframeMaterial]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const pointerX = globalPointerRef.current.x;
    const pointerY = globalPointerRef.current.y;
    const pose = SECTION_POSES[activeSection];

    state.camera.position.z = THREE.MathUtils.damp(
      state.camera.position.z,
      pose.camZ,
      3.5,
      dt
    );
    state.camera.position.y = THREE.MathUtils.damp(
      state.camera.position.y,
      pose.camY,
      3.5,
      dt
    );
    state.camera.lookAt(0, 0.05, 0);

    if (rootRef.current) {
      const scrollTwist = Math.sin(scrollProgress * Math.PI * 1.5) * 0.22;
      const targetRotY = paused
        ? pose.rootRotY
        : pose.rootRotY + pointerX * 0.42 + scrollTwist;
      const targetRotX = paused ? 0 : -pointerY * 0.12;

      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        targetRotY,
        4.2,
        dt
      );
      rootRef.current.rotation.x = THREE.MathUtils.damp(
        rootRef.current.rotation.x,
        targetRotX,
        4.2,
        dt
      );
      rootRef.current.position.y = THREE.MathUtils.damp(
        rootRef.current.position.y,
        pose.rootPosY,
        3.5,
        dt
      );
    }
  });

  return (
    <group ref={rootRef}>
      <Float
        speed={paused ? 0 : 1.2}
        rotationIntensity={paused ? 0 : 0.03}
        floatIntensity={paused ? 0 : 0.08}
      >
        <group
          ref={modelContainerRef}
          position={[modelOffset.x, modelOffset.y, modelOffset.z]}
          scale={modelScale}
        >
          <primitive object={fbx} />
        </group>
      </Float>
    </group>
  );
}

useFBX.preload(MODEL_PATH);

export function HeroScene(props: HeroSceneProps) {
  const nocturnal = props.isDarkTheme || props.activeSection === "contact";

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 0.22, 4.9], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
      onContextMenu={(e) => e.preventDefault()}
      style={{ background: "transparent" }}
      className="h-full w-full"
    >
      <ambientLight intensity={nocturnal ? 0.8 : 0.95} />
      <directionalLight
        position={[3.5, 5.5, 5]}
        intensity={nocturnal ? 1.55 : 1.75}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight
        position={[-4, 2, -2]}
        intensity={nocturnal ? 1.05 : 0.7}
        color="#60a5fa"
      />
      <pointLight
        position={[2, -0.5, 3]}
        intensity={nocturnal ? 0.95 : 0.45}
        color="#fb923c"
      />

      <Suspense fallback={null}>
        <AndarilhoModel {...props} />
      </Suspense>

      <ContactShadows
        position={[0, -1.48, 0]}
        opacity={nocturnal ? 0.45 : 0.28}
        scale={5.5}
        blur={2.4}
        far={3.5}
      />

      <Environment preset={nocturnal ? "night" : "studio"} />
    </Canvas>
  );
}
