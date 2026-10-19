type MotherboardModelProps = {
    widthMm: number;
    heightMm: number;
};

export function MotherboardModel({
    widthMm,
    heightMm,
}: MotherboardModelProps) {
    const scaleFactor = 0.01;

    const width = widthMm * scaleFactor;
    const height = heightMm * scaleFactor;

    return (
        <mesh>
            <boxGeometry args={[0.08, height, width]} />
            <meshStandardMaterial color="#1f3b2d" />
        </mesh>
    );
}