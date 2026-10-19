type GpuModelProps = {
    lengthMm: number;
    heightMm: number;
    widthMm: number;
};

export function GpuModel ({
    lengthMm,
    heightMm,
    widthMm,
}: GpuModelProps) {
    const scaleFactor = 0.01;

    const length = lengthMm * scaleFactor;
    const height = heightMm * scaleFactor;
    const width = widthMm * scaleFactor;

    return (
        <mesh>
            <boxGeometry args = {[height, width, length]} />
            <meshStandardMaterial color="#30343b" />
        </mesh>
    );
}