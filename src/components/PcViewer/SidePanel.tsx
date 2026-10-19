import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";


type SidePanelProps = {
    width: number;
    height: number;
    depth: number;
    panelThickness: number;
    isOpen: boolean;
};

export function SidePanel({
    width,
    height,
    depth,
    panelThickness,
    isOpen,
    
}: SidePanelProps) {
    const meshRef = useRef<THREE.Mesh>(null);

    const closedX = -width / 2;
    const openX = -width / 2;

    useFrame(() => {
        if (!meshRef.current) return;

        const targetX = isOpen ? openX : closedX;

        meshRef.current.position.x = THREE.MathUtils.lerp(
            meshRef.current.position.x,
            targetX,
            0.1
        );

        const material = meshRef.current.material as THREE.MeshStandardMaterial;
        
        const targetOpacity = isOpen ? 0 : 0.25;

        material.opacity = THREE.MathUtils.lerp(
            material.opacity,
            targetOpacity,
            0.06
        );
    });

    return (
        <mesh
        ref={meshRef}
        position={[isOpen ? openX : closedX, 0, 0]}>
            <boxGeometry args={[panelThickness, height, depth]} />
            <meshStandardMaterial
                color="#6f8793"
                transparent
                opacity={0.25}
            />
        </mesh>
    );
}
