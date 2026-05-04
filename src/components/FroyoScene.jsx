import { Canvas, useFrame } from "@react-three/fiber";
import {
    ContactShadows,
    Environment,
    OrbitControls,
    useTexture,
} from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import logo from "../assets/logo.png";

const fallbackPosition = [0.16, -0.3, -0.22];
const flavourPositions = [
    [0, -0.45, -0.2],
    [-0.12, -0.47, -0.2],
    [0.12, -0.47, -0.2],
    [-0.36, -0.47, -0.22],
    [0.26, -0.47, -0.22],
];

const toppingPositions = [
    [-0.08, -0.3, 0.14],
    [0.08, -0.28, 0.13],
    [0.02, -0.18, 0.13],
    [-0.12, -0.23, 0.16],
    [0.12, -0.34, 0.16],
];

const sprinklePieces = [
    [-0.16, 0.01, 0.15, 0.2],
    [-0.09, 0.07, 0.12, -0.45],
    [0.01, 0, 0.17, 0.82],
    [0.08, 0.08, 0.11, -0.1],
    [0.15, -0.01, 0.14, 0.55],
    [-0.05, 0.15, 0.08, -0.85],
    [0.11, 0.17, 0.07, 0.34],
    [-0.13, 0.18, 0.08, 0.72],
    [0, 0.22, 0.05, -0.3],
    [-0.07, 0.26, 0.03, 0.5],
    [0.07, 0.27, 0.03, -0.62],
    [0.02, 0.32, 0.01, 0.14],
    [-0.18, 0.11, 0.09, -0.22],
    [0.18, 0.12, 0.09, 0.9],
    [-0.02, 0.08, 0.18, -0.7],
];

const blueberryPieces = [
    [-0.11, 0, 0.04, 0.044],
    [-0.04, 0.03, 0.09, 0.051],
    [0.04, 0, 0.04, 0.046],
    [0.1, 0.03, 0.1, 0.053],
    [0.02, 0.07, 0.13, 0.043],
];

const pomegranatePieces = [
    [-0.11, -0.02, 0.04],
    [-0.07, 0.02, 0.09],
    [-0.03, -0.02, 0.13],
    [0.03, 0.03, 0.08],
    [0.08, -0.01, 0.12],
    [0.12, 0.03, 0.05],
    [-0.08, 0.07, 0.13],
    [0.03, 0.09, 0.14],
    [0.09, 0.07, 0.1],
    [-0.02, 0.12, 0.08],
    [0.13, 0.11, 0.04],
    [-0.13, 0.1, 0.06],
];

const strawberryPieces = [
    {
        position: [-0.11, 0, 0.07],
        rotation: [0.2, -0.45, -0.28],
        scale: [0.58, 0.46, 0.26],
    },
    {
        position: [0.02, 0.04, 0.12],
        rotation: [0.1, 0.25, 0.16],
        scale: [0.52, 0.42, 0.22],
    },
    {
        position: [0.11, -0.02, 0.07],
        rotation: [0.25, 0.55, 0.34],
        scale: [0.48, 0.38, 0.22],
    },
];

const kiwiPieces = [
    {
        position: [-0.11, 0, 0.08],
        rotation: [1.15, -0.25, -0.38],
        scale: 0.78,
    },
    {
        position: [0.02, 0.05, 0.13],
        rotation: [1.05, 0.18, 0.16],
        scale: 0.7,
    },
    {
        position: [0.12, -0.03, 0.08],
        rotation: [1.2, 0.32, 0.42],
        scale: 0.66,
    },
];

function Cup() {
    const logoTexture = useTexture(logo);
    logoTexture.colorSpace = THREE.SRGBColorSpace;
    logoTexture.minFilter = THREE.LinearFilter;
    logoTexture.magFilter = THREE.LinearFilter;
    logoTexture.generateMipmaps = false;
    logoTexture.needsUpdate = true;
    const cupTexture = useMemo(() => {
        const canvas = document.createElement("canvas");
        canvas.width = 2048;
        canvas.height = 1024;

        const context = canvas.getContext("2d");
        context.fillStyle = "#fffdf8";
        context.fillRect(0, 0, canvas.width, canvas.height);

        const drawOval = (x, y, width, height, rotation, color) => {
            context.save();
            context.translate(x, y);
            context.rotate(rotation);
            context.fillStyle = color;
            context.strokeStyle = "rgba(9, 9, 9, 0.12)";
            context.lineWidth = 2;
            context.beginPath();
            context.ellipse(0, 0, width / 2, height / 2, 0, 0, Math.PI * 2);
            context.fill();
            context.stroke();
            context.restore();
        };

        const drawDot = (x, y, radius) => {
            context.fillStyle = "#ec1682";
            context.strokeStyle = "rgba(9, 9, 9, 0.14)";
            context.lineWidth = 2;
            context.beginPath();
            context.arc(x, y, radius, 0, Math.PI * 2);
            context.fill();
            context.stroke();
        };

        [
            [80, 170, 210, 112, -0.9, "#ff69a9"],
            [285, 118, 180, 86, 0.15, "#62d3e8"],
            [560, 142, 320, 124, -0.42, "#b8d84c"],
            [1030, 130, 370, 124, -0.18, "#62d3e8"],
            [1525, 130, 250, 112, 0.62, "#ff69a9"],
            [1840, 242, 170, 94, 1.2, "#d8fb59"],
            [110, 575, 290, 104, 0.92, "#49bdd2"],
            [318, 900, 285, 126, 0.12, "#49bdd2"],
            [1305, 882, 290, 100, -0.78, "#ffd733"],
            [1715, 690, 300, 100, -0.95, "#ff69a9"],
            [1985, 640, 245, 100, 0.7, "#62d3e8"],
            [1965, 385, 160, 86, -0.3, "#d8fb59"],
            [885, 270, 120, 56, -0.08, "#62d3e8"],
            [1230, 300, 130, 60, -0.05, "#b8d84c"],
            [730, 785, 170, 72, -0.52, "#ffd733"],
            [1425, 780, 170, 72, 0.48, "#ff69a9"],
            [930, 900, 210, 82, -0.15, "#49bdd2"],
        ].forEach(([x, y, width, height, rotation, color]) => {
            drawOval(x, y, width, height, rotation, color);
        });

        [
            [420, 302, 18],
            [520, 800, 17],
            [640, 715, 16],
            [900, 830, 15],
            [1020, 750, 17],
            [1230, 820, 16],
            [1510, 650, 16],
            [1770, 500, 18],
            [780, 352, 15],
            [1110, 364, 15],
            [860, 694, 14],
            [1160, 702, 14],
            [980, 918, 16],
            [1360, 914, 16],
        ].forEach(([x, y, radius]) => drawDot(x, y, radius));

        const texture = new THREE.CanvasTexture(canvas);
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = 8;
        texture.needsUpdate = true;

        return texture;
    }, [logoTexture]);

        return (
        <group position={[0, -0.72, 0]} rotation={[0, Math.PI, 0]}>
            <mesh castShadow receiveShadow>
                <cylinderGeometry args={[0.7, 0.47, 0.95, 160, 1, true]} />
                <meshPhysicalMaterial
                    color="#fffdf8"
                    map={cupTexture}
                    clearcoat={0.28}
                    clearcoatRoughness={0.18}
                    metalness={0}
                    roughness={0.38}
                    side={THREE.DoubleSide}
                />
            </mesh>

            <mesh position={[0, 0.46, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
                <torusGeometry args={[0.69, 0.052, 24, 160]} />
                <meshPhysicalMaterial
                    color="#ffffff"
                    clearcoat={0.45}
                    clearcoatRoughness={0.12}
                    roughness={0.24}
                />
            </mesh>

            <mesh position={[0, 0.435, 0]} receiveShadow>
                <cylinderGeometry args={[0.6, 0.58, 0.024, 160]} />
                <meshPhysicalMaterial
                    color="#ffffff"
                    clearcoat={0.25}
                    clearcoatRoughness={0.2}
                    roughness={0.36}
                />
            </mesh>

            <mesh position={[0, 0.422, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.4, 0.58, 160]} />
                <meshBasicMaterial color="#e9e9e5" transparent opacity={0.28} side={THREE.DoubleSide} />
            </mesh>

            <mesh position={[0, -0.48, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
                <torusGeometry args={[0.42, 0.017, 14, 96]} />
                <meshPhysicalMaterial color="#f8f5ef" roughness={0.36} clearcoat={0.18} />
            </mesh>

            <mesh position={[0, -0.025, -0.672]} rotation={[0.02, Math.PI, 0]} renderOrder={3}>
                <planeGeometry args={[0.94, 0.54]} />
                <meshBasicMaterial
                    map={logoTexture}
                    transparent
                    alphaTest={0.14}
                    depthWrite={false}
                    toneMapped={false}
                />
            </mesh>
        </group>
    );
}

function YogurtScoop({ flavour, position, delay = 0 }) {
    const group = useRef();
    const scale = useRef(0.16);

    useEffect(() => {
        if (!group.current) return;
        group.current.position.set(position[0], 2.72 + delay * 0.55, position[2]);
        group.current.scale.setScalar(0.16);
        scale.current = 0.16;
    }, [delay, flavour.id, position]);

    useFrame((state, delta) => {
        if (!group.current) return;

        const t = state.clock.elapsedTime - delay;
        const started = t > 0;
        const targetY = started ? position[1] : 2.72 + delay * 0.55;

        group.current.position.y = THREE.MathUtils.damp(
            group.current.position.y,
            targetY,
            6.2,
            delta
        );

        scale.current = THREE.MathUtils.damp(scale.current, started ? 1 : 0.16, 5.6, delta);
        group.current.scale.setScalar(scale.current);

        if (t > 0 && t < 1.4) {
            group.current.rotation.y += delta * 0.2;
        }
    });

    const material = useMemo(
        () =>
            new THREE.MeshPhysicalMaterial({
                color: flavour.color,
                clearcoat: 0.7,
                clearcoatRoughness: 0.24,
                metalness: 0,
                roughness: 0.36,
                sheen: 0.6,
            }),
        [flavour.color]
    );

    return (
        <group ref={group} position={[position[0], 2.72, position[2]]} scale={0.16}>
            <mesh position={[0, 0.13, 0]} scale={[0.36, 0.13, 0.32]} castShadow material={material}>
                <sphereGeometry args={[0.92, 96, 48]} />
            </mesh>

            <mesh position={[0.03, 0.27, 0]} scale={[0.34, 0.17, 0.3]} castShadow material={material}>
                <sphereGeometry args={[0.7, 96, 48]} />
            </mesh>

            <mesh position={[-0.02, 0.41, 0]} scale={[0.3, 0.19, 0.27]} castShadow material={material}>
                <sphereGeometry args={[0.5, 96, 48]} />
            </mesh>

            <mesh position={[0.02, 0.53, 0]} scale={[0.2, 0.14, 0.19]} castShadow material={material}>
                <sphereGeometry args={[0.48, 64, 32]} />
            </mesh>

            <mesh position={[0.03, 0.66, 0]} rotation={[0, 0, -0.18]} scale={[0.23, 0.34, 0.23]} castShadow material={material}>
                <coneGeometry args={[0.16, 0.34, 64]} />
            </mesh>

        </group>
    );
}

function YogurtMix({ flavours }) {
    return (
        <>
            {flavours.map((flavour, index) => {
                const position = flavourPositions[index] || fallbackPosition;
                const delay = index * 0.26;

                return (
                    <group key={flavour.id}>
                        <YogurtScoop flavour={flavour} position={position} delay={delay} />
                    </group>
                );
            })}
        </>
    );
}

function ToppingMesh({ type, position, delay = 0 }) {
    const ref = useRef();
    useEffect(() => {
        if (!ref.current) return;
        ref.current.position.set(position[0], 3.15, position[2]);
    }, [delay, position, type]);

    useFrame((state, delta) => {
        if (!ref.current) return;

        const targetY = state.clock.elapsedTime > 1.15 + delay / 1000 ? position[1] : 3.15;
        ref.current.position.y = THREE.MathUtils.damp(ref.current.position.y, targetY, 5, delta);

        if (state.clock.elapsedTime < 1.45 + delay / 1000) {
            ref.current.rotation.x += delta * 1.2;
            ref.current.rotation.y += delta * 0.9;
        }
    });

    if (type === "blueberries") {
        return (
            <group ref={ref} position={[position[0], 3.15, position[2]]}>
                {blueberryPieces.map(([x, y, z, size], i) => (
                    <group key={i} position={[x, y, z]}>
                        <mesh castShadow>
                            <sphereGeometry args={[size, 48, 28]} />
                            <meshPhysicalMaterial
                                color={i % 2 === 0 ? "#17285f" : "#1f3478"}
                                clearcoat={0.7}
                                clearcoatRoughness={0.16}
                                roughness={0.36}
                            />
                        </mesh>
                        <mesh position={[-size * 0.18, size * 0.28, size * 0.58]} scale={[1, 0.45, 0.45]}>
                            <sphereGeometry args={[size * 0.28, 20, 10]} />
                            <meshBasicMaterial color="#ffffff" transparent opacity={0.22} />
                        </mesh>
                        <mesh position={[size * 0.12, size * 0.1, size * 0.82]} scale={[1, 1, 0.25]}>
                            <sphereGeometry args={[size * 0.22, 20, 10]} />
                            <meshStandardMaterial color="#0d1a45" roughness={0.7} />
                        </mesh>
                    </group>
                ))}
            </group>
        );
    }

    if (type === "pomegranate") {
        return (
            <group ref={ref} position={[position[0], 3.15, position[2]]}>
                {pomegranatePieces.map(([x, y, z], i) => (
                    <mesh
                        key={i}
                        position={[x, y, z]}
                        scale={[1, 0.82, 0.92]}
                        castShadow
                    >
                        <sphereGeometry args={[0.026 + (i % 3) * 0.003, 28, 14]} />
                        <meshPhysicalMaterial
                            color={["#b90e31", "#d21f45", "#8f0825"][i % 3]}
                            clearcoat={0.82}
                            clearcoatRoughness={0.12}
                            roughness={0.24}
                        />
                    </mesh>
                ))}
            </group>
        );
    }

    if (type === "strawberry") {
        return (
            <group ref={ref} position={[position[0], 3.15, position[2]]}>
                {strawberryPieces.map((piece, pieceIndex) => (
                    <group
                        key={pieceIndex}
                        position={piece.position}
                        rotation={piece.rotation}
                        scale={piece.scale}
                    >
                        <mesh castShadow>
                            <sphereGeometry args={[0.11, 48, 24]} />
                            <meshPhysicalMaterial
                                color={pieceIndex === 1 ? "#ef2850" : "#d9163f"}
                                clearcoat={0.62}
                                clearcoatRoughness={0.2}
                                roughness={0.42}
                            />
                        </mesh>
                        <mesh position={[0, -0.08, 0]} scale={[0.9, 0.75, 0.8]} castShadow>
                            <coneGeometry args={[0.11, 0.15, 48]} />
                            <meshPhysicalMaterial
                                color={pieceIndex === 1 ? "#ef2850" : "#d9163f"}
                                clearcoat={0.62}
                                clearcoatRoughness={0.2}
                                roughness={0.42}
                            />
                        </mesh>
                        <mesh position={[0, 0.11, 0]} rotation={[0, 0, 0.2]} scale={[1, 0.45, 0.55]}>
                            <sphereGeometry args={[0.038, 18, 8]} />
                            <meshStandardMaterial color="#2f8f4e" roughness={0.62} />
                        </mesh>
                        {Array.from({ length: 10 }).map((_, i) => (
                            <mesh
                                key={i}
                                position={[
                                    (Math.sin(i * 1.7) * 0.034),
                                    0.03 - i * 0.009,
                                    0.09,
                                ]}
                                rotation={[0, 0, i * 0.2]}
                                scale={[1, 0.5, 0.32]}
                            >
                                <sphereGeometry args={[0.005, 8, 6]} />
                                <meshBasicMaterial color="#ffd88a" />
                            </mesh>
                        ))}
                    </group>
                ))}
            </group>
        );
    }

    if (type === "kiwi") {
        return (
            <group ref={ref} position={[position[0], 3.15, position[2]]}>
                {kiwiPieces.map((piece, pieceIndex) => (
                    <group
                        key={pieceIndex}
                        position={piece.position}
                        rotation={piece.rotation}
                        scale={piece.scale}
                    >
                        <mesh castShadow>
                            <cylinderGeometry args={[0.085, 0.085, 0.018, 48]} />
                            <meshPhysicalMaterial color="#8a5a2b" roughness={0.62} clearcoat={0.18} />
                        </mesh>
                        <mesh position={[0, 0.011, 0]} castShadow>
                            <cylinderGeometry args={[0.072, 0.072, 0.012, 48]} />
                            <meshPhysicalMaterial color="#8ed23b" roughness={0.45} clearcoat={0.28} />
                        </mesh>
                        <mesh position={[0, 0.019, 0]} castShadow>
                            <cylinderGeometry args={[0.027, 0.027, 0.006, 32]} />
                            <meshStandardMaterial color="#f3f2c4" roughness={0.5} />
                        </mesh>
                        {Array.from({ length: 12 }).map((_, i) => {
                            const angle = (i / 12) * Math.PI * 2;

                            return (
                                <mesh
                                    key={i}
                                    position={[
                                        Math.cos(angle) * 0.045,
                                        0.024,
                                        Math.sin(angle) * 0.045,
                                    ]}
                                    scale={[1, 0.5, 0.7]}
                                >
                                    <sphereGeometry args={[0.0045, 8, 6]} />
                                    <meshBasicMaterial color="#1d1a16" />
                                </mesh>
                            );
                        })}
                    </group>
                ))}
            </group>
        );
    }

    return (
        <group ref={ref} position={[position[0], 3.15, position[2]]}>
            {sprinklePieces.map(([x, y, z, angle], i) => (
                <mesh
                    key={i}
                    position={[x, y, z]}
                    rotation={[Math.PI / 2.15, 0.18, angle]}
                    castShadow
                >
                    <capsuleGeometry args={[0.009, 0.065, 5, 10]} />
                    <meshPhysicalMaterial
                        color={["#f51ab7", "#16bfd1", "#f5c400", "#f8f8f8"][i % 4]}
                        clearcoat={0.45}
                        clearcoatRoughness={0.2}
                        roughness={0.38}
                    />
                </mesh>
            ))}
        </group>
    );
}

function Toppings({ selectedToppings }) {
    return (
        <>
            {selectedToppings.map((item, index) => (
                <ToppingMesh
                    key={item.id}
                    type={item.id}
                    position={toppingPositions[index] || [0, 0.2, 0.55]}
                    delay={index * 120}
                />
            ))}
        </>
    );
}

function SceneContent({ flavours, selectedToppings }) {
    return (
        <>
            <color attach="background" args={["#ffffff"]} />

            <ambientLight intensity={0.78} />
            <directionalLight
                position={[3.5, 5, 4.5]}
                intensity={2.45}
                castShadow
                shadow-mapSize={[2048, 2048]}
            />
            <pointLight position={[-3, 2.8, 4]} intensity={0.65} color="#d9efff" />
            <pointLight position={[3, 2.2, 2.5]} intensity={0.58} color="#ffd6ef" />

            <group position={[0, -0.02, 0]} rotation={[0.02, -0.02, 0]} scale={1}>
                <Cup />
                <YogurtMix flavours={flavours} />
                <Toppings selectedToppings={selectedToppings} />
            </group>

            <ContactShadows position={[-0.005, -1.3, 0]} opacity={0.12} scale={2} blur={1.45} far={2.5} />
            <Environment preset="studio" />

            <OrbitControls
                enableZoom={false}
                enablePan={false}
                enableRotate={false}
                minPolarAngle={Math.PI / 2.55}
                maxPolarAngle={Math.PI / 2.05}
            />
        </>
    );
}

export default function FroyoScene({ flavours, selectedToppings }) {
    return (
        <Canvas
            className="relative z-10"
            shadows
            camera={{
                position: [0, 0.16, 5.8],
                fov: 32,
            }}
            gl={{
                antialias: true,
                alpha: true,
            }}
        >
            <SceneContent flavours={flavours} selectedToppings={selectedToppings} />
        </Canvas>
    );
}
