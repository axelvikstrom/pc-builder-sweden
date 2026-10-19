type SidePanelProps = {
    width: number;
    height: number;
    depth: number;
    panelThickness: number;
};

export function SidePanel({
    width,
    height,
    depth,
    panelThickness,
}: SidePanelProps) {
    return (
        <mesh position={[-width / 2, 0, 0]}>
            <boxGeometry args={[panelThickness, height, depth]} />
            <meshStandardMaterial
                color="#6f8793"
                transparent
                opacity={0.25}
            />
        </mesh>
    );
}
