import { SidePanel } from "./SidePanel";


type GenericCaseProps = {
    width?: number;
    height?: number;
    depth?: number;
    isPanelOpen?: boolean;
};

export function GenericCase({
    width = 215,
    height = 447,
    depth = 469,
    isPanelOpen = false,
}: GenericCaseProps) {
    const scaleFactor = 0.01;

    const w = width * scaleFactor;
    const h = height * scaleFactor;
    const d = depth * scaleFactor;

    const panelThickness = 0.08;

    return (
        <group>

            {/* Bottom */}
            <mesh position={[0, -h / 2, 0]}>
                <boxGeometry args={[w, panelThickness, d]} />
                <meshStandardMaterial color="#252a31" />
            </mesh>

            {/* Top */}
            <mesh position={[0, h / 2, 0]}>
                <boxGeometry args={[w, panelThickness, d]} />
                <meshStandardMaterial color="#252a31" />
            </mesh>

            {/* Back */}
            <mesh position={[0, 0, -d / 2]}>
                <boxGeometry args={[w, h, panelThickness]} />
                <meshStandardMaterial color="#252a31" />
            </mesh>

            {/* Front */}
            <mesh position={[0, 0, d / 2]}>
                <boxGeometry args={[w, h, panelThickness]} />
                <meshStandardMaterial color="#303470" />
            </mesh>

            {/* Right side */}
            <mesh position={[w / 2, 0, 0]}>
                <boxGeometry args={[panelThickness, h, d]} />
                <meshStandardMaterial color="#252a31" />
            </mesh>

            <SidePanel
                width={w}
                height={h}
                depth={d}
                panelThickness={panelThickness}
                isOpen={isPanelOpen}
            />

            {/* PSU Shroud */}
            <mesh position={[0, -h / 3.3, 0]}>
                <boxGeometry args={[w * 0.9, h * 0.22, d * 0.9]} />
                <meshStandardMaterial color="#1d2127" />
            </mesh>
        </group>
    );
}