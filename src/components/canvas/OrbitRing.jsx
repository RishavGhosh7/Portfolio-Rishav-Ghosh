import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Ring } from "@react-three/drei";

const OrbitRing = (props) => {
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.2;
    }
  });

  return (
    <Ring ref={ringRef} {...props}>
      <meshStandardMaterial
        color="#00c9ff"
        transparent
        opacity={0.4}
        side={2}
      />
    </Ring>
  );
};

export default OrbitRing;
