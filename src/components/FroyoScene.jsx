import { Canvas, useFrame } from "@react-three/fiber";
import {
    ContactShadows,
    Environment,
    OrbitControls,
    useTexture,
} from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import logo from "../assets/cylogo.png";

const fallbackPosition = [0.16, -0.3, -0.22];
const flavourPositions = [
    [0, -0.45, -0.2],
    [-0.12, -0.47, -0.2],
    [0.12, -0.47, -0.2],
    [-0.30, -0.47, -0.22],
    [0.26, -0.47, -0.22],
];

const toppingPositions = [
    [-0.08, -0.2, 0.14],
    [0.1, -0.19, 0.13],
    [0.1, -0.18, 0.13],
    [-0.05, -0.1, 0.16],
    [0.12, -0.1, 0.16],
];

function hashSeed(input) {
    let h = 1779033703 ^ input.length;
    for (let i = 0; i < input.length; i += 1) {
        h = Math.imul(h ^ input.charCodeAt(i), 3432918353);
        h = (h << 13) | (h >>> 19);
    }
    return () => {
        h = Math.imul(h ^ (h >>> 16), 2246822507);
        h = Math.imul(h ^ (h >>> 13), 3266489909);
        h ^= h >>> 16;
        return (h >>> 0) / 4294967296;
    };
}

function createSprinkleScatter(count, seedKey, radiusX = 0.19, radiusZ = 0.11) {
    const rand = hashSeed(seedKey);
    return Array.from({ length: count }).map((_, idx) => {
        const t = (idx / Math.max(1, count - 1)) * Math.PI * 2 + rand() * 0.7;
        const r = (0.25 + rand() * 0.75) * Math.sqrt(rand());
        return {
            x: Math.cos(t) * radiusX * r + (rand() - 0.5) * 0.018,
            y: -0.045 + rand() * 0.12,
            z: 0.045 + Math.sin(t) * radiusZ * r + rand() * 0.04,
            rx: rand() * Math.PI,
            ry: rand() * Math.PI,
            rz: rand() * Math.PI,
        };
    });
}

function Cup() {
    const logoTexture = useTexture(logo);
    logoTexture.colorSpace = THREE.SRGBColorSpace;
    logoTexture.minFilter = THREE.LinearFilter;
    logoTexture.magFilter = THREE.LinearFilter;
    logoTexture.generateMipmaps = false;
    logoTexture.needsUpdate = true;
    return (
        <group position={[0, -0.72, 0]} rotation={[0, Math.PI, 0]}>
            <mesh castShadow receiveShadow>
                <cylinderGeometry args={[0.66, 0.44, 0.97, 160, 1, true]} />
                <meshPhysicalMaterial
                    color="#fffdf8"
                    clearcoat={0.28}
                    clearcoatRoughness={0.18}
                    metalness={0}
                    roughness={0.38}
                    side={THREE.DoubleSide}
                />
            </mesh>

            <mesh position={[0, 0.47, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
                <torusGeometry args={[0.65, 0.05, 24, 160]} />
                <meshPhysicalMaterial
                    color="#ffffff"
                    clearcoat={0.45}
                    clearcoatRoughness={0.12}
                    roughness={0.24}
                />
            </mesh>

            <mesh position={[0, 0.445, 0]} receiveShadow>
                <cylinderGeometry args={[0.56, 0.54, 0.024, 160]} />
                <meshPhysicalMaterial
                    color="#ffffff"
                    clearcoat={0.25}
                    clearcoatRoughness={0.2}
                    roughness={0.36}
                />
            </mesh>

            <mesh position={[0, 0.432, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.37, 0.54, 160]} />
                <meshBasicMaterial color="#e9e9e5" transparent opacity={0.28} side={THREE.DoubleSide} />
            </mesh>

            <mesh position={[0, -0.5, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
                <torusGeometry args={[0.39, 0.016, 14, 96]} />
                <meshPhysicalMaterial color="#f8f5ef" roughness={0.36} clearcoat={0.18} />
            </mesh>

            <mesh position={[0, -0.15, -0.63]} rotation={[0.02, Math.PI, 0]} renderOrder={3}>
                <planeGeometry args={[1.15, 0.86]} />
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

function ToppingMesh({ type, position, delay = 0, spread = 1 }) {
    const ref = useRef();
    const freshScatter = useMemo(
        () => ({
            kiwi: createSprinkleScatter(7, `fresh-kiwi-${spread}`, 0.2 * spread, 0.11 * spread),
            strawberry: createSprinkleScatter(6, `fresh-strawberry-${spread}`, 0.19 * spread, 0.1 * spread),
            pomegranate: createSprinkleScatter(10, `fresh-pomegranate-${spread}`, 0.2 * spread, 0.12 * spread),
        }),
        [spread]
    );
    const chipScatter = useMemo(
        () => createSprinkleScatter(22, `chips-${spread}`, 0.21 * spread, 0.12 * spread),
        [spread]
    );
    const oreoScatter = useMemo(
        () => createSprinkleScatter(26, `oreo-${spread}`, 0.21 * spread, 0.12 * spread),
        [spread]
    );
    const nutsScatter = useMemo(
        () => createSprinkleScatter(14, `nuts-${spread}`, 0.2 * spread, 0.11 * spread),
        [spread]
    );
    const jellyScatter = useMemo(
        () => createSprinkleScatter(11, `jellies-${spread}`, 0.19 * spread, 0.1 * spread),
        [spread]
    );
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

    if (type === "fresh-fruits") {
        return (
            <group ref={ref} position={[position[0], 3.15, position[2]]}>
                {freshScatter.kiwi.map((p, i) => (
                    <mesh
                        key={`kiwi-${i}`}
                        position={[p.x, p.y, p.z]}
                        rotation={[p.rx, p.ry, p.rz]}
                        castShadow
                    >
                        <cylinderGeometry args={[0.03, 0.03, 0.014, 24]} />
                        <meshPhysicalMaterial color="#6ecf66" roughness={0.45} clearcoat={0.2} />
                    </mesh>
                ))}

                {freshScatter.strawberry.map((p, i) => (
                    <mesh
                        key={`strawberry-${i}`}
                        position={[p.x, p.y, p.z]}
                        rotation={[p.rx, p.ry, p.rz]}
                        castShadow
                    >
                        <sphereGeometry args={[0.024, 20, 14]} />
                        <meshPhysicalMaterial color="#e4284c" roughness={0.4} clearcoat={0.28} />
                    </mesh>
                ))}

                {freshScatter.pomegranate.map((p, i) => (
                    <mesh
                        key={`pomegranate-${i}`}
                        position={[p.x, p.y, p.z]}
                        rotation={[p.rx, p.ry, p.rz]}
                        castShadow
                    >
                        <sphereGeometry args={[0.012, 14, 10]} />
                        <meshPhysicalMaterial color="#b51245" roughness={0.3} clearcoat={0.4} />
                    </mesh>
                ))}
            </group>
        );
    }

    if (type === "choco-chips") {
        return (
            <group ref={ref} position={[position[0], 3.15, position[2]]}>
                {chipScatter.map((p, i) => (
                    <mesh
                        key={i}
                        position={[p.x, p.y, p.z]}
                        rotation={[Math.PI + p.rx * 0.12, p.ry, p.rz * 0.4]}
                        castShadow
                    >
                        <coneGeometry args={[0.012, 0.02, 14]} />
                        <meshPhysicalMaterial color="#2f1a16" roughness={0.75} clearcoat={0.06} />
                    </mesh>
                ))}
            </group>
        );
    }

    if (type === "oreo-crumbs") {
        return (
            <group ref={ref} position={[position[0], 3.15, position[2]]}>
                {oreoScatter.map((p, i) => (
                    <mesh
                        key={i}
                        position={[p.x, p.y, p.z]}
                        rotation={[p.rx, p.ry, p.rz]}
                        castShadow
                    >
                        <sphereGeometry args={[0.007 + (i % 3) * 0.002, 10, 8]} />
                        <meshStandardMaterial color="#2b211d" roughness={0.85} />
                    </mesh>
                ))}
            </group>
        );
    }

    if (type === "nuts") {
        return (
            <group ref={ref} position={[position[0], 3.15, position[2]]}>
                {nutsScatter.map((p, i) => (
                    <mesh
                        key={i}
                        position={[p.x, p.y, p.z]}
                        rotation={[p.rx, p.ry, p.rz]}
                        castShadow
                    >
                        <capsuleGeometry args={[0.012, 0.032, 6, 10]} />
                        <meshPhysicalMaterial
                            color={["#cf9a56", "#ecd3b0", "#b67f42", "#b34f39", "#f0e0c5"][i % 5]}
                            roughness={0.62}
                            clearcoat={0.16}
                        />
                    </mesh>
                ))}
            </group>
        );
    }

    if (type === "jellies") {
        return (
            <group ref={ref} position={[position[0], 3.15, position[2]]}>
                {jellyScatter.map((p, i) => (
                    <mesh
                        key={i}
                        position={[p.x, p.y, p.z]}
                        rotation={[p.rx, p.ry, p.rz]}
                        castShadow
                    >
                        <capsuleGeometry args={[0.018, 0.022, 8, 12]} />
                        <meshPhysicalMaterial
                            color={["#ffd239", "#ff8d3b", "#d83261", "#74c54c", "#6d3fb8", "#f6d289"][i % 6]}
                            transmission={0.22}
                            transparent
                            opacity={0.92}
                            roughness={0.3}
                            clearcoat={0.45}
                        />
                    </mesh>
                ))}
            </group>
        );
    }

    return null;
}

function Toppings({ selectedToppings, flavoursCount }) {
    const spread =
        flavoursCount <= 1 ? 0.68 : flavoursCount === 2 ? 0.84 : flavoursCount === 3 ? 1 : flavoursCount === 4 ? 1.12 : 1.24;

    return (
        <>
            {selectedToppings.map((item, index) => (
                <ToppingMesh
                    key={item.id}
                    type={item.id}
                    position={toppingPositions[index] || [0, 0.2, 0.55]}
                    delay={index * 120}
                    spread={spread}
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
                <Toppings selectedToppings={selectedToppings} flavoursCount={flavours.length} />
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
