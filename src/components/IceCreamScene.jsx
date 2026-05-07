import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const fallbackPosition = [0, -0.46, -0.2];
const flavourLayoutsByCount = {
    1: [[0, -0.30, -0.2]],
    2: [
        [0, -0.25, -0.2],
        [0, -0.25, -0.2],
    ],
    3: [
        [0, -0.23, -0.2],
        [0, -0.23, -0.2],
        [0, -0.23, -0.2],
    ],
    4: [
        [0, -0.22, -0.2],
        [0, -0.22, -0.2],
        [0, -0.22, -0.2],
        [0, -0.22, -0.2],
    ],
    5: [
        [0, -0.21, -0.2],
        [0, -0.21, -0.2],
        [0, -0.21, -0.2],
        [0, -0.21, -0.2],
        [0, -0.21, -0.2],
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

const brownieBitPieces = [
    [-0.12, 0.0, 0.06, 0.032],
    [-0.05, 0.04, 0.12, 0.029],
    [0.03, -0.01, 0.08, 0.031],
    [0.1, 0.03, 0.13, 0.028],
    [0.0, 0.08, 0.05, 0.027],
];

const oreoBitPieces = [
    [-0.11, 0.0, 0.07, 0.026],
    [-0.03, 0.05, 0.12, 0.024],
    [0.05, -0.01, 0.09, 0.026],
    [0.12, 0.03, 0.05, 0.023],
    [0.0, 0.08, 0.06, 0.022],
];

const miniMmsPieces = [
    [-0.12, -0.01, 0.07, "#f2d94e"],
    [-0.05, 0.04, 0.12, "#e75183"],
    [0.03, 0.0, 0.08, "#58b5ef"],
    [0.1, 0.03, 0.13, "#83d65a"],
    [0.01, 0.08, 0.05, "#f08f4e"],
    [0.13, -0.01, 0.06, "#9d6be0"],
];

const gummyBearPieces = [
    [-0.1, 0.0, 0.07, "#ff5f9b"],
    [-0.02, 0.04, 0.12, "#6ed8ff"],
    [0.07, 0.0, 0.08, "#8fe56b"],
    [0.13, 0.03, 0.05, "#ffbf4d"],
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
function ConeFloorShadow() {
  return (
    <mesh
      position={[0, -1.40, 0.02]}
      rotation={[-Math.PI / 2, 0, 0]}
      scale={[0.48, 0.32, 1]}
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

function Cone() {
    const waffleTexture = useMemo(() => {
        const size = 512;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) return null;

        ctx.fillStyle = "#d4b07a";
        ctx.fillRect(0, 0, size, size);

        // subtle baked shading variation
        for (let i = 0; i < 2200; i += 1) {
            const x = Math.random() * size;
            const y = Math.random() * size;
            const r = Math.random() * 2.3 + 0.4;
            const alpha = Math.random() * 0.08;
            ctx.fillStyle = `rgba(122,84,34,${alpha})`;
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
        }

        // diagonal waffle pattern
        ctx.strokeStyle = "rgba(155,109,53,0.38)";
        ctx.lineWidth = 3;
        const step = 34;
        for (let i = -size; i < size * 2; i += step) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i - size, size);
            ctx.stroke();
        }
        for (let i = -size; i < size * 2; i += step) {
            ctx.beginPath();
            ctx.moveTo(i, size);
            ctx.lineTo(i - size, 0);
            ctx.stroke();
        }

        const texture = new THREE.CanvasTexture(canvas);
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        texture.repeat.set(2.4, 3.1);
        texture.anisotropy = 8;
        texture.colorSpace = THREE.SRGBColorSpace;
        return texture;
    }, []);

    return (
        <group position={[0, -0.75, 0]}>
            <mesh rotation={[Math.PI, 0, 0]}>
                <coneGeometry args={[0.5, 1.25, 64, 1, true]} />
                <meshPhysicalMaterial
                    color="#d5b27b"
                    map={waffleTexture || null}
                    bumpMap={waffleTexture || null}
                    bumpScale={0.04}
                    clearcoat={0.08}
                    clearcoatRoughness={0.5}
                    metalness={0}
                    roughness={0.78}
                    side={THREE.DoubleSide}
                />
            </mesh>
        </group>
    );
}

function IceCreamScoop({
    flavour,
    position,
    animateIn = true,
    targetScale = 1,
    dippedTop = false,
    showTip = true,
}) {
    const group = useRef();
    const scale = useRef(0.16 * targetScale);
    const initialized = useRef(false);
    const isDropping = useRef(false);

    useEffect(() => {
        if (!group.current) return;

        if (!initialized.current) {
            if (animateIn) {
                group.current.position.set(position[0], 2.68, position[2]);
                group.current.scale.setScalar(0.16 * targetScale);
                scale.current = 0.16 * targetScale;
                isDropping.current = true;
            } else {
                group.current.position.set(position[0], position[1], position[2]);
                group.current.scale.setScalar(targetScale);
                scale.current = targetScale;
            }
            initialized.current = true;
        }
    }, [animateIn, position, targetScale]);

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

        scale.current = THREE.MathUtils.damp(
            scale.current,
            targetScale,
            isDropping.current ? 9.6 : 8.2,
            delta
        );
        group.current.scale.setScalar(scale.current);

        if (isDropping.current) {
            group.current.rotation.y += delta * 0.2;
            const reachedY = Math.abs(group.current.position.y - targetY) < 0.015;
            const reachedScale = Math.abs(scale.current - targetScale) < 0.03;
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
    const dippedMaterial = useMemo(
        () =>
            new THREE.MeshPhysicalMaterial({
                color: "#4a2a1f",
                clearcoat: 0.84,
                clearcoatRoughness: 0.12,
                metalness: 0,
                roughness: 0.32,
                sheen: 0.5,
            }),
        []
    );

    return (
        <group ref={group} position={[position[0], 2.72, position[2]]} scale={0.16 * targetScale}>
            <mesh position={[0, 0.13, 0]} scale={[0.5, 0.18, 0.44]} material={material}>
                <sphereGeometry args={[0.92, 96, 48]} />
            </mesh>

            <mesh position={[0.03, 0.33, 0]} scale={[0.45, 0.22, 0.39]} material={material}>
                <sphereGeometry args={[0.7, 96, 48]} />
            </mesh>

            <mesh position={[-0.02, 0.53, 0]} scale={[0.39, 0.25, 0.34]} material={material}>
                <sphereGeometry args={[0.5, 96, 48]} />
            </mesh>

            <mesh position={[0.02, 0.72, 0]} scale={[0.28, 0.2, 0.25]} material={dippedTop ? dippedMaterial : material}>
                <sphereGeometry args={[0.48, 64, 32]} />
            </mesh>

            {showTip && (
                <mesh position={[0.03, 0.91, 0]} rotation={[0, 0, -0.18]} scale={[0.32, 0.48, 0.31]} material={dippedTop ? dippedMaterial : material}>
                    <coneGeometry args={[0.16, 0.34, 64]} />
                </mesh>
            )}

        </group>
    );
}

function IceCreamMix({ flavours, hasDipped = false }) {
    const seenFlavoursRef = useRef(new Set());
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
                const total = Math.max(1, flavours.length);
                const t = total === 1 ? 0 : index / (total - 1);
                const isFirst = index === 0;
                const isTop = index === total - 1;
                const layerScale = 1.06 - t * 0.2;
                const position = [
                    0,
                    -0.36 + t * 0.24,
                    -0.2,
                ];

                return (
                    <group key={flavour.id}>
                        <IceCreamScoop
                            flavour={flavour}
                            position={position}
                            animateIn={newFlavourIds.has(flavour.id)}
                            targetScale={layerScale + (isFirst ? 0.01 : 0)}
                            dippedTop={hasDipped}
                            showTip={isTop}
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

    if (type === "brownie-bits") {
        return (
            <group ref={ref} position={[position[0], 3.15, position[2]]}>
                {brownieBitPieces.map(([x, y, z, s], i) => (
                    <mesh
                        key={i}
                        position={[x, y, z]}
                        rotation={[i * 0.3, i * 0.5, i * 0.2]}
                        castShadow
                    >
                        <boxGeometry args={[s * 1.15, s, s]} />
                        <meshPhysicalMaterial color="#5d3a2d" roughness={0.74} clearcoat={0.06} />
                    </mesh>
                ))}
            </group>
        );
    }

    if (type === "oreo-bits") {
        return (
            <group ref={ref} position={[position[0], 3.15, position[2]]}>
                {oreoBitPieces.map(([x, y, z, s], i) => (
                    <group key={i} position={[x, y, z]} rotation={[0.15, i * 0.4, i * 0.2]}>
                        <mesh castShadow>
                            <cylinderGeometry args={[s, s, s * 0.5, 18]} />
                            <meshStandardMaterial color="#2a2524" roughness={0.78} />
                        </mesh>
                        <mesh position={[0, 0, 0]} scale={[0.85, 0.35, 0.85]}>
                            <cylinderGeometry args={[s * 0.9, s * 0.9, s * 0.45, 18]} />
                            <meshStandardMaterial color="#f2eee6" roughness={0.72} />
                        </mesh>
                    </group>
                ))}
            </group>
        );
    }

    if (type === "mini-mms") {
        return (
            <group ref={ref} position={[position[0], 3.15, position[2]]}>
                {miniMmsPieces.map(([x, y, z, color], i) => (
                    <mesh key={i} position={[x, y, z]} rotation={[Math.PI / 2.2, 0, i * 0.28]} castShadow>
                        <capsuleGeometry args={[0.016, 0.004, 6, 12]} />
                        <meshPhysicalMaterial color={color} roughness={0.44} clearcoat={0.5} />
                    </mesh>
                ))}
            </group>
        );
    }

    if (type === "gummy-bears") {
        return (
            <group ref={ref} position={[position[0], 3.15, position[2]]}>
                {gummyBearPieces.map(([x, y, z, color], i) => (
                    <group key={i} position={[x, y, z]} rotation={[0, i * 0.45, 0]}>
                        <mesh castShadow>
                            <capsuleGeometry args={[0.022, 0.05, 8, 14]} />
                            <meshPhysicalMaterial
                                color={color}
                                transparent
                                opacity={0.85}
                                transmission={0.4}
                                thickness={0.5}
                                roughness={0.25}
                                clearcoat={0.35}
                            />
                        </mesh>
                        <mesh position={[-0.012, 0.03, 0]}>
                            <sphereGeometry args={[0.01, 12, 8]} />
                            <meshStandardMaterial color={color} transparent opacity={0.9} />
                        </mesh>
                        <mesh position={[0.012, 0.03, 0]}>
                            <sphereGeometry args={[0.01, 12, 8]} />
                            <meshStandardMaterial color={color} transparent opacity={0.9} />
                        </mesh>
                    </group>
                ))}
            </group>
        );
    }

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

    if (type === "dipped") {
        return null;
    }

    if (type === "sprinkles") {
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

    return null;
}

function Toppings({ selectedToppings }) {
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

    const getToppingPosition = (index, totalToppings) => {
        const spread = 0.22;
        const angleStep = (Math.PI * 2) / Math.max(1, totalToppings);
        const angle = index * angleStep - Math.PI / 2;
        const radius = spread * (0.82 + (index % 2) * 0.18);

        return [
            Math.cos(angle) * radius,
            0.02 + (index % 3) * 0.012,
            0.2 + Math.sin(angle) * spread * 0.42,
        ];
    };

    return (
        <>
            {selectedToppings.map((item, index) => (
                <ToppingMesh
                    key={item.id}
                    type={item.id}
                    position={getToppingPosition(index, selectedToppings.length)}
                    animateIn={newToppingIds.has(item.id)}
                />
            ))}
        </>
    );
}

function SceneContent({ flavours, selectedToppings }) {
    const hasDipped = selectedToppings.some((item) => item.id === "dipped");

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

<ConeFloorShadow/>
            <group position={[0, -0.02, 0]} rotation={[0.02, -0.02, 0]} scale={1}>
                <Cone />
                <IceCreamMix flavours={flavours} hasDipped={hasDipped} />
                <Toppings selectedToppings={selectedToppings} />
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

export default function IceCreamScene({ flavours, selectedToppings }) {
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
