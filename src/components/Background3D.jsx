import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { OrbitControls, Environment } from "@react-three/drei";
import { FloatingParticles, AnimatedSphere, OrbitRing } from "./canvas";

const Background3D = () => {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{
          position: [0, 0, 10],
          fov: 75,
        }}
        className="w-full h-full"
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight
            position={[-10, -10, -10]}
            intensity={0.5}
            color="#3b82f6"
          />

          <FloatingParticles />
          <AnimatedSphere position={[3, 2, 0]} args={[1, 32, 32]} />
          <AnimatedSphere position={[-3, -2, 0]} args={[0.8, 32, 32]} />
          <OrbitRing args={[2, 2.1, 32]} position={[0, 0, 0]} />
          <OrbitRing
            args={[4, 4.1, 32]}
            position={[0, 0, 0]}
            rotation={[0, 0, Math.PI / 4]}
          />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Background3D;
