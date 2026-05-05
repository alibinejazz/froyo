import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, OrbitControls, useTexture } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import logo from "../assets/logo.png";

const fallbackPosition = [0, -0.46, -0.2];
const flavourLayoutsByCount = {
    1: [[0, -0.45, -0.2]],
    2: [
        [-0.16, -0.47, -0.2],
        [0.16, -0.47, -0.2],
    ],
    3: [
        [-0.26, -0.47, -0.2],
        [0, -0.45, -0.18],
        [0.26, -0.47, -0.2],
    ],
    4: [
        [-0.31, -0.48, -0.22],
        [-0.1, -0.45, -0.18],
        [0.1, -0.45, -0.18],
        [0.31, -0.48, -0.22],
    ],
    5: [
        [-0.34, -0.49, -0.22],
        [-0.17, -0.46, -0.19],
        [0, -0.44, -0.17],
        [0.17, -0.46, -0.19],
        [0.34, -0.49, -0.22],
    ],
};

const sprinklePieces = [
  [-0.23, 0.04, 0.13, 0.35],
  [-0.15, 0.08, 0.20, -0.55],
  [-0.05, 0.06, 0.24, 0.95],
  [0.06, 0.10, 0.18, -0.18],
  [0.17, 0.05, 0.22, 0.68],

  [-0.20, 0.14, 0.08, -0.92],
  [-0.10, 0.17, 0.15, 0.42],
  [0.02, 0.15, 0.10, -0.34],
  [0.13, 0.18, 0.16, 0.78],
  [0.22, 0.13, 0.08, -0.66],

  [-0.14, 0.23, 0.05, 0.58],
  [-0.04, 0.26, 0.12, -0.82],
  [0.08, 0.24, 0.06, 0.22],
  [0.18, 0.21, 0.13, -0.48],

  [-0.01, 0.31, 0.04, 0.9],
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
function CupFloorShadow() {
  return (
    <mesh
      position={[0, -1.48, 0.02]}
      rotation={[-Math.PI / 2, 0, 0]}
      scale={[0.9, 0.38, 1]}
      blur={1.45}
    >
      <circleGeometry args={[1, 96]} />
      <meshBasicMaterial
        color="#000000"
        transparent
        opacity={0.1}
        depthWrite={false}
      />
    </mesh>
  );
}

function Cup() {
    const logoTexture = useTexture(logo);
    const lowerBandShape = useMemo(() => {
        const shape = new THREE.Shape();
        shape.moveTo(-0.778, -0.54);
        shape.quadraticCurveTo(-0.4, -0.72, 0.18, -0.66);
        shape.quadraticCurveTo(1.02, -0.62, 0.72, -0.34);
        shape.lineTo(0.72, -0.72);
        shape.quadraticCurveTo(0.1, -0.89, -0.7, -0.76);
        shape.closePath();
        return shape;
    }, []);

    return (
        <group position={[0, -0.8, 0]}>
            <mesh >
                <cylinderGeometry args={[0.79, 0.53, 1.1, 160, 1, true]} />
                <meshPhysicalMaterial
                    color="#fffef9"
                    clearcoat={0.35}
                    clearcoatRoughness={0.18}
                    metalness={0}
                    roughness={0.46}
                    side={THREE.FrontSide}
                />
            </mesh>

            {/* <mesh position={[0, -0.55, 0]} >
                <circleGeometry args={[0.53, 160]} />
                <meshPhysicalMaterial
                    color="#fbfbfa"
                    clearcoat={0.2}
                    clearcoatRoughness={0.3}
                    roughness={0.5}
                />
            </mesh> */}

            <mesh position={[0, 0.56, 0]} rotation={[Math.PI / 2, 0, 0]} >
                <torusGeometry args={[0.79, 0.045, 20, 160]} />
                <meshPhysicalMaterial
                    color="#fffdf8"
                    clearcoat={0.65}
                    clearcoatRoughness={0.16}
                    roughness={0.32}
                />
            </mesh>

            {/* <mesh position={[0, 0.545, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.58, 0.75, 160]} />
                <meshBasicMaterial color="#f7f3ec" transparent opacity={0.72} side={THREE.DoubleSide} />
            </mesh> */}

            <group position={[0, -0.035, 0.705]} rotation={[-0.06, 0, 0]} >
                <mesh position={[0.01, 0.54, 0]} scale={[0.89, 1.2, 1]}>
                    <cylinderGeometry args={[0.76, 0.72, 0.1, 160, 1, true]} />
                    <meshPhysicalMaterial
                        color="#67bff0"
                        clearcoat={0.5}
                        clearcoatRoughness={0.2}
                        roughness={0.34}
                        side={THREE.FrontSide}
                    />
                </mesh>

                <mesh position={[0.010, 0.36, 0.004]} scale={[0.636, 1, 1]}>
                    <shapeGeometry args={[lowerBandShape, 48]} />
                    <meshPhysicalMaterial
                        color="#67bff0"
                        clearcoat={0.46}
                        clearcoatRoughness={0.24}
                        roughness={0.36}
                        side={THREE.DoubleSide}
                    />
                </mesh>
            </group>

            <mesh position={[0, 0.07, 0.765]} rotation={[-0.06, 0, 0]}>
                <planeGeometry args={[0.54, 0.56]} />
                <meshBasicMaterial
                    map={logoTexture}
                    transparent
                    alphaTest={0.08}
                    toneMapped={false}
                />
            </mesh>
        </group>
    );
}

function YogurtScoop({ flavour, position, animateIn = true }) {
    const group = useRef();
    const scale = useRef(0.16);
    const initialized = useRef(false);
    const isDropping = useRef(false);

    useEffect(() => {
        if (!group.current) return;

        if (!initialized.current) {
            if (animateIn) {
                group.current.position.set(position[0], 2.68, position[2]);
                group.current.scale.setScalar(0.16);
                scale.current = 0.16;
                isDropping.current = true;
            } else {
                group.current.position.set(position[0], position[1], position[2]);
                group.current.scale.setScalar(1);
                scale.current = 1;
            }
            initialized.current = true;
        }
    }, [animateIn, position]);

    useFrame((state, delta) => {
        if (!group.current) return;

        const targetY = position[1];

        group.current.position.x = THREE.MathUtils.damp(
            group.current.position.x,
            position[0],
            8.8,
            delta
        );
        group.current.position.y = THREE.MathUtils.damp(
            group.current.position.y,
            targetY,
            isDropping.current ? 10.5 : 8.8,
            delta
        );
        group.current.position.z = THREE.MathUtils.damp(
            group.current.position.z,
            position[2],
            8.8,
            delta
        );

        scale.current = THREE.MathUtils.damp(scale.current, 1, isDropping.current ? 9.6 : 8.2, delta);
        group.current.scale.setScalar(scale.current);

        if (isDropping.current) {
            group.current.rotation.y += delta * 0.2;
            const reachedY = Math.abs(group.current.position.y - targetY) < 0.015;
            const reachedScale = Math.abs(scale.current - 1) < 0.03;
            if (reachedY && reachedScale) {
                isDropping.current = false;
            }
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
            <mesh position={[0, 0.13, 0]} scale={[0.5, 0.18, 0.44]} material={material}>
                <sphereGeometry args={[0.92, 96, 48]} />
            </mesh>

            <mesh position={[0.03, 0.33, 0]} scale={[0.45, 0.22, 0.39]} material={material}>
                <sphereGeometry args={[0.7, 96, 48]} />
            </mesh>

            <mesh position={[-0.02, 0.53, 0]} scale={[0.39, 0.25, 0.34]} material={material}>
                <sphereGeometry args={[0.5, 96, 48]} />
            </mesh>

            <mesh position={[0.02, 0.72, 0]} scale={[0.28, 0.2, 0.25]} material={material}>
                <sphereGeometry args={[0.48, 64, 32]} />
            </mesh>

            <mesh position={[0.03, 0.91, 0]} rotation={[0, 0, -0.18]} scale={[0.32, 0.48, 0.31]} material={material}>
                <coneGeometry args={[0.16, 0.34, 64]} />
            </mesh>

        </group>
    );
}

function YogurtMix({ flavours }) {
    const seenFlavoursRef = useRef(new Set());
    const flavourPositions =
        flavourLayoutsByCount[flavours.length] || flavourLayoutsByCount[5];
    const newFlavourIds = useMemo(
        () => new Set(flavours.filter((flavour) => !seenFlavoursRef.current.has(flavour.id)).map((flavour) => flavour.id)),
        [flavours]
    );

    useEffect(() => {
        flavours.forEach((flavour) => {
            seenFlavoursRef.current.add(flavour.id);
        });
    }, [flavours]);

    return (
        <>
            {flavours.map((flavour, index) => {
                const position = flavourPositions[index] || fallbackPosition;
                const delay = index * 0.26;

                return (
                    <group key={flavour.id}>
                        <YogurtScoop
                            flavour={flavour}
                            position={position}
                            animateIn={newFlavourIds.has(flavour.id)}
                        />
                    </group>
                );
            })}
        </>
    );
}

function ToppingMesh({ type, position, animateIn = true }) {
    const ref = useRef();
    const initialized = useRef(false);
    const isDropping = useRef(false);

    useEffect(() => {
        if (!ref.current) return;
        if (!initialized.current) {
            ref.current.position.set(position[0], animateIn ? 2.95 : position[1], position[2]);
            if (animateIn) {
                isDropping.current = true;
            }
            initialized.current = true;
        }
    }, [animateIn, position]);

    useFrame((_, delta) => {
        if (!ref.current) return;

        const targetY = position[1];
        ref.current.position.x = THREE.MathUtils.damp(ref.current.position.x, position[0], 10.5, delta);
        ref.current.position.y = THREE.MathUtils.damp(ref.current.position.y, targetY, isDropping.current ? 12 : 10.5, delta);
        ref.current.position.z = THREE.MathUtils.damp(ref.current.position.z, position[2], 10.5, delta);

        if (isDropping.current) {
            ref.current.rotation.x += delta * 1.8;
            ref.current.rotation.y += delta * 1.35;
            if (Math.abs(ref.current.position.y - targetY) < 0.015) {
                isDropping.current = false;
            }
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

function Toppings({ selectedToppings, flavourCount }) {
    const seenToppingsRef = useRef(new Set());
    const newToppingIds = useMemo(
        () => new Set(selectedToppings.filter((item) => !seenToppingsRef.current.has(item.id)).map((item) => item.id)),
        [selectedToppings]
    );

    useEffect(() => {
        selectedToppings.forEach((item) => {
            seenToppingsRef.current.add(item.id);
        });
    }, [selectedToppings]);

    const getToppingPosition = (index, totalToppings, flavourCount) => {
        const compact = flavourCount <= 1;
        const spread = compact ? 0.06 : flavourCount <= 2 ? 0.12 : 0.3;
        const angleStep = (Math.PI * 2) / Math.max(1, totalToppings);
        const angle = index * angleStep - Math.PI / 2;
        const radius = spread * (0.82 + (index % 2) * 0.18);

        return [
            Math.cos(angle) * radius,
            compact ? -0.21 : -0.21 + (index % 3) * 0.01,
            0.16 + Math.sin(angle) * spread * 0.4,
        ];
    };

    return (
        <>
            {selectedToppings.map((item, index) => (
                <ToppingMesh
                    key={item.id}
                    type={item.id}
                    position={getToppingPosition(index, selectedToppings.length, flavourCount)}
                    animateIn={newToppingIds.has(item.id)}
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
            />
            <pointLight position={[-3, 2.8, 4]} intensity={0.65} color="#d9efff" />
            <pointLight position={[3, 2.2, 2.5]} intensity={0.58} color="#ffd6ef" />

<CupFloorShadow/>
            <group position={[0, -0.02, 0]} rotation={[0.02, -0.02, 0]} scale={1}>
                <Cup />
                <YogurtMix flavours={flavours} />
                <Toppings selectedToppings={selectedToppings} flavourCount={flavours.length} />
            </group>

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
