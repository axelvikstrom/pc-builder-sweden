type GenericCaseProps = {
    width?: number;
    height?: number;
    depth?: number;
};

export function GenericCase( {
    width = 215,
    height = 447,
    depth = 469,
}:  GenericCaseProps ) {
    const scaleFactor = 0.01;


    return (
        <mesh
        scale = {[
            width * scaleFactor,
            height * scaleFactor,
            depth * scaleFactor
        ]}
        >
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#30343b" />
        </mesh>
    );
}