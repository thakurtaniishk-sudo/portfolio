
import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Stars } from "@react-three/drei";

function Core() {
  const mesh = useRef();
  const outerMesh = useRef();

  useFrame((state, delta) => {
    if (mesh.current) {
      mesh.current.rotation.x += delta * 0.2;
      mesh.current.rotation.y += delta * 0.3;
    }

    if (outerMesh.current) {
      outerMesh.current.rotation.x -= delta * 0.1;
      outerMesh.current.rotation.z += delta * 0.15;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={1.5}>
      <group>
        <mesh ref={mesh}>
          <icosahedronGeometry args={[1.5, 2]} />
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#7c3aed"
            emissiveIntensity={0.8}
            wireframe
          />
        </mesh>

        <mesh ref={outerMesh}>
          <icosahedronGeometry args={[1.9, 1]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#06b6d4"
            emissiveIntensity={0.5}
            wireframe
            transparent
            opacity={0.3}
          />
        </mesh>

        <mesh>
          <sphereGeometry args={[0.65, 32, 32]} />
          <meshStandardMaterial
            color="#6366f1"
            emissive="#4f46e5"
            emissiveIntensity={1.5}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>

        {[0, Math.PI / 3, Math.PI / 1.5].map((angle, index) => (
          <mesh
            key={index}
            rotation={[angle, Math.PI / 4, angle]}
          >
            <torusGeometry args={[2.2, 0.012, 12, 100]} />
            <meshBasicMaterial
              color={index === 1 ? "#a855f7" : "#22d3ee"}
              transparent
              opacity={0.6}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

export default function Scene3D() {
  return (
    <div className="scene-container">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[5, 5, 5]} intensity={20} color="#8b5cf6" />
        <pointLight position={[-5, -5, 3]} intensity={15} color="#22d3ee" />

        <Suspense fallback={null}>
          <Stars
            radius={50}
            depth={30}
            count={800}
            factor={3}
            fade
            speed={0.5}
          />

          <Core />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}
