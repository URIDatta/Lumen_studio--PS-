import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  ContactShadows,
  useGLTF,
  Center,
} from "@react-three/drei";
import { useReducedMotion } from "framer-motion";

/* =========================================================
   3D LENS MODEL
   ========================================================= */

function LensModel({ pointer }) {
  const group = useRef();
  const { scene } = useGLTF("/models/lens.glb");

  const reduce = useReducedMotion();

  // Avoid calling matchMedia during SSR/build
  const touch =
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches;

  useFrame((state, dt) => {
    if (!group.current) return;

    if (touch || reduce) {
      // Cinematic idle movement
      group.current.rotation.y += dt ;

      group.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.35) * 0.08;

      group.current.rotation.z =
        Math.sin(state.clock.elapsedTime * 0.22) * 0.025;
    } else {
      // Smooth mouse-follow movement
      const targetY = pointer.current.x * 0.55;
      const targetX = -pointer.current.y * 0.45;

      group.current.rotation.y +=
        (targetY - group.current.rotation.y) * 0.06;

      group.current.rotation.x +=
        (targetX - group.current.rotation.x) * 0.06;

      // Very subtle roll
      group.current.rotation.z +=
        (pointer.current.x * 0.04 - group.current.rotation.z) * 0.04;
    }
  });

  return (
    <group ref={group}>
      <Center>
        <primitive
          object={scene}
          scale={1}
          castShadow
          receiveShadow
        />
      </Center>
    </group>
  );
}

/* =========================================================
   CURSOR TRACKING LIGHT
   ========================================================= */

function MoverLight({ pointer }) {
  const light = useRef();

  useFrame(() => {
    if (!light.current) return;

    light.current.position.x = pointer.current.x * 4;
    light.current.position.y = 3 + pointer.current.y * 2;
    light.current.position.z = 4;
  });

  return (
    <directionalLight
      ref={light}
      position={[2, 3, 4]}
      intensity={1.6}
      color="#fff4e2"
      castShadow
    />
  );
}

/* =========================================================
   HERO LENS
   ========================================================= */

export default function HeroLens() {
  const pointer = useRef({ x: 0, y: 0 });
  const reduce = useReducedMotion();

  return (
    <div
      className="hero-stage"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();

        pointer.current = {
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
        };
      }}
      onPointerLeave={() => {
        pointer.current = { x: 0, y: 0 };
      }}
    >
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{
          position: [-6,0,0],
          fov: 38,
        }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
        }}
        frameloop={reduce ? "demand" : "always"}
      >
        {/* Base lighting */}
        <ambientLight intensity={0.5} />

        {/* Cursor-following light */}
        <MoverLight pointer={pointer} />

        {/* Lens */}
        <LensModel pointer={pointer} />

        {/* Ground shadow */}
        <ContactShadows
          position={[0, -1.4, 0]}
          opacity={0.28}
          scale={7}
          blur={2.6}
          far={3}
        />

        {/* Reflections / environment */}
        <Environment preset="apartment" />
      </Canvas>

      <span className="lens-caption">
        85mm · f/1.4 — our favourite way of seeing
      </span>
    </div>
  );
}

/* =========================================================
   PRELOAD MODEL
   ========================================================= */

useGLTF.preload("/models/lens.glb");



// import { useRef } from "react";
// import { Canvas, useFrame, useThree } from "@react-three/fiber";
// import { Environment, ContactShadows } from "@react-three/drei";
// import { useMotionValue, useReducedMotion } from "framer-motion";

// function LensGroup({ pointer }) {
//   const group = useRef();
//   const reduce = useReducedMotion();
//   const touch = matchMedia("(pointer: coarse)").matches;

//   useFrame((state, dt) => {
//     if (!group.current) return;
//     if (touch || reduce) {
//       // idle cinematic rotation
//       group.current.rotation.y += dt * 0.25;
//       group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.12;
//     } else {
//       group.current.rotation.y += (pointer.current.x * 0.55 - group.current.rotation.y) * 0.06;
//       group.current.rotation.x += (-pointer.current.y * 0.45 - group.current.rotation.x) * 0.06;
//     }
//   });

//   return (
//     <group ref={group}>
//       {/* barrel */}
//       <mesh castShadow>
//         <cylinderGeometry args={[1.35, 1.35, 0.55, 96]} />
//         <meshStandardMaterial color="#e8e5de" metalness={0.35} roughness={0.35} />
//       </mesh>
//       {/* knurled ring */}
//       <mesh position={[0, 0.32, 0]}>
//         <torusGeometry args={[1.36, 0.045, 24, 96]} />
//         <meshStandardMaterial color="#2a2a26" metalness={0.6} roughness={0.4} />
//       </mesh>
//       {/* focus ring (accent) */}
//       <mesh position={[0, 0.18, 0]}>
//         <torusGeometry args={[1.36, 0.03, 16, 96]} />
//         <meshStandardMaterial color="#9a7b4f" metalness={0.7} roughness={0.3} />
//       </mesh>
//       {/* front glass */}
//       <mesh position={[0, 0.29, 0]}>
//         <cylinderGeometry args={[1.05, 1.05, 0.05, 64]} />
//         <meshPhysicalMaterial color="#10161f" metalness={0.2} roughness={0.05} clearcoat={1} clearcoatRoughness={0.1} />
//       </mesh>
//       {/* inner element */}
//       <mesh position={[0, 0.31, 0]}>
//         <cylinderGeometry args={[0.62, 0.62, 0.03, 48]} />
//         <meshStandardMaterial color="#1b2836" metalness={0.9} roughness={0.1} emissive="#31465e" emissiveIntensity={0.35} />
//       </mesh>
//       {/* glint */}
//       <mesh position={[0.42, 0.34, 0.42]} rotation={[0.9, 0, 0.6]}>
//         <circleGeometry args={[0.16, 32]} />
//         <meshBasicMaterial color="#ffffff" transparent opacity={0.55} />
//       </mesh>
//       {/* rear cap */}
//       <mesh position={[0, -0.3, 0]}>
//         <cylinderGeometry args={[1.0, 0.9, 0.12, 64]} />
//         <meshStandardMaterial color="#d0ccc2" metalness={0.3} roughness={0.5} />
//       </mesh>
//     </group>
//   );
// }

// /** a soft accent spotlight that subtly tracks the cursor */
// function MoverLight({ pointer }) {
//   const { scene } = useThree();
//   useFrame(() => {
//     const l = scene.getObjectByName("mover");
//     if (l) l.position.set(pointer.current.x * 4, 3 + pointer.current.y * 2, 4);
//   });
//   return (
//     <directionalLight name="mover" position={[2, 3, 4]} intensity={1.6} color="#fff4e2" />
//   );
// }

// export default function HeroLens() {
//   const pointer = useRef({ x: 0, y: 0 });
//   const reduce = useReducedMotion();

//   return (
//     <div
//       className="hero-stage"
//       onPointerMove={(e) => {
//         const r = e.currentTarget.getBoundingClientRect();
//         pointer.current = {
//           x: ((e.clientX - r.left) / r.width - 0.5) * 2,
//           y: ((e.clientY - r.top) / r.height - 0.5) * 2,
//         };
//       }}
//       onPointerLeave={() => (pointer.current = { x: 0, y: 0 })}
//     >
//       <Canvas
//         shadows
//         dpr={[1, 1.8]}
//         camera={{ position: [0, 0.6, 5.2], fov: 38 }}
//         gl={{ antialias: true, powerPreference: "high-performance" }}
//         frameloop={reduce ? "demand" : "always"}
//       >
//         <ambientLight intensity={0.5} />
//         <MoverLight pointer={pointer} />
//         <LensGroup pointer={pointer} />
//         <ContactShadows position={[0, -1.4, 0]} opacity={0.28} scale={7} blur={2.6} far={3} />
//         <Environment preset="apartment" />
//       </Canvas>
//       <span className="lens-caption">85mm · f/1.4 — our favourite way of seeing</span>
//     </div>
//   );
// }