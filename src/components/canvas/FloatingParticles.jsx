import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";

const FloatingParticles = (props) => {
  const ref = useRef();

  // Create floating particles
  const particles = useMemo(() => {
    const points = [];
    const count = 2000;

    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 20;
      const y = (Math.random() - 0.5) * 20;
      const z = (Math.random() - 0.5) * 20;

      points.push(x, y, z);
    }

    return new Float32Array(points);
  }, []);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.1;
      ref.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <Points ref={ref} positions={particles} stride={3} frustumCulled {...props}>
      <PointMaterial
        transparent
        color="#3b82f6"
        size={0.01}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.6}
      />
    </Points>
  );
};

export default FloatingParticles;
