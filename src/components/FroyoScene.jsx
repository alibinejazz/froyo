import { Canvas, useFrame } from "@react-three/fiber";
import {
    Environment,
    ContactShadows,
    OrbitControls,
    Text,
    Float,
} from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

function Cup() {
    return (
        <group position={[0, -1.15, 0]}>
            {/* cup body */}
            <mesh castShadow receiveShadow>
                <cylinderGeometry args={[1.18, 0.82, 1.9, 96, 1, true]} />
                <meshPhysicalMaterial
                    color="#ffffff"
                    roughness={0.38}
                    metalness={0}
                    clearcoat={0.35}
                    clearcoatRoughness={0.25}
                    side={THREE.DoubleSide}
                />
            </mesh>

            {/* blue lower band */}
            <mesh position={[0, -0.55, 0.01]} castShadow>
                <cylinderGeometry args={[1.12, 0.88, 0.42, 96, 1, true]} />
                <meshStandardMaterial
                    color="#78bff0"
                    roughness={0.42}
                    side={THREE.DoubleSide}
                />
            </mesh>

            {/* rim */}
            <mesh position={[0, 0.96, 0]} castShadow receiveShadow>
                <torusGeometry args={[1.2, 0.075, 24, 128]} />
                <meshPhysicalMaterial color="#ffffff" roughness={0.25} clearcoat={0.5} />
            </mesh>

            {/* inside shadow */}
            <mesh position={[0, 0.9, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <circleGeometry args={[1.06, 96]} />
                <meshStandardMaterial color="#f4fbff" roughness={0.7} />
            </mesh>

            {/* logo text approximation */}
            <group position={[0, -0.08, 1.02]} rotation={[0, 0, 0]}>
                <Text
                    fontSize={0.26}
                    fontWeight={900}
                    color="#31246f"
                    anchorX="center"
                    anchorY="middle"
                    outlineWidth={0.005}
                    outlineColor="#31246f"
                >
                    FOMO
                </Text>

                <Text
                    position={[0, -0.28, 0]}
                    fontSize={0.26}
                    fontWeight={900}
                    color="#31246f"
                    anchorX="center"
                    anchorY="middle"
                    outlineWidth={0.005}
                    outlineColor="#31246f"
                >
                    FROYO
                </Text>

                <mesh position={[0.02, 0.03, 0.01]}>
                    <boxGeometry args={[0.15, 0.45, 0.015]} />
                    <meshStandardMaterial color="#78bff0" />
                </mesh>
            </group>
        </group>
    );
}

function YogurtSwirl({ flavour }) {
    const group = useRef();
    const [visibleScale, setVisibleScale] = useState(0);

    useEffect(() => {
        setVisibleScale(0);
        const timeout = setTimeout(() => setVisibleScale(1), 50);
        return () => clearTimeout(timeout);
    }, [flavour.id]);

    useFrame((_, delta) => {
        if (!group.current) return;
        const target = visibleScale;
        group.current.scale.lerp(new THREE.Vector3(target, target, target), delta * 4);
        group.current.rotation.y += delta * 0.18;
    });

    const material = useMemo(
        () =>
            new THREE.MeshPhysicalMaterial({
                color: flavour.color,
                roughness: 0.28,
                metalness: 0,
                clearcoat: 0.55,
                clearcoatRoughness: 0.18,
                sheen: 0.35,
            }),
        [flavour.color]
    );

    return (
        <group ref={group} position={[0, -0.35, 0]} scale={[0.78, 0.78, 0.78]}>

            {/* base layer (inside cup) */}
            <mesh position={[0, 0.4, 0]} scale={[1.05, 0.28, 0.95]} castShadow material={material}>
                <sphereGeometry args={[1.02, 96, 48]} />
            </mesh>

            {/* mid layer */}
            <mesh position={[0.02, 0.7, 0]} scale={[0.9, 0.32, 0.85]} castShadow material={material}>
                <sphereGeometry args={[0.76, 96, 48]} />
            </mesh>

            {/* upper layer */}
            <mesh position={[-0.02, 0.95, 0]} scale={[0.75, 0.38, 0.8]} castShadow material={material}>
                <sphereGeometry args={[0.55, 96, 48]} />
            </mesh>

            {/* tip (small, not huge spike) */}
            <mesh position={[0.02, 1.15, 0]} scale={[0.7, 0.7, 0.7]} castShadow material={material}>
                <coneGeometry args={[0.28, 0.55, 64]} />
            </mesh>

            {/* highlight 1 */}
            <mesh position={[-0.18, 0.78, 0.45]} rotation={[0.5, 0, -0.2]}>
                <torusGeometry args={[0.28, 0.02, 16, 64, Math.PI * 1.1]} />
                <meshBasicMaterial color="#ffffff" transparent opacity={0.25} />
            </mesh>

            {/* highlight 2 */}
            <mesh position={[-0.22, 0.52, 0.5]} rotation={[0.45, 0, -0.25]}>
                <torusGeometry args={[0.36, 0.025, 16, 64, Math.PI * 1.1]} />
                <meshBasicMaterial color="#ffffff" transparent opacity={0.2} />
            </mesh>

        </group>
    );
}

function PourStream({ flavour }) {
    const ref = useRef();

    useEffect(() => {
        if (!ref.current) return;
        ref.current.scale.y = 0;
    }, [flavour.id]);

    useFrame((state) => {
        if (!ref.current) return;
        const t = state.clock.elapsedTime % 2.2;
        const active = t < 1.1;
        ref.current.visible = active;
        ref.current.scale.y = THREE.MathUtils.lerp(
            ref.current.scale.y,
            active ? 1 : 0,
            0.08
        );
    });

    return (
        <mesh ref={ref} position={[0, 2.05, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.055, 1.2, 32]} />
            <meshPhysicalMaterial
                color={flavour.color}
                roughness={0.25}
                clearcoat={0.45}
            />
        </mesh>
    );
}

function ToppingMesh({ type, position, delay = 0 }) {
    const ref = useRef();
    const [dropped, setDropped] = useState(false);

    useEffect(() => {
        setDropped(false);
        const timeout = setTimeout(() => setDropped(true), 120 + delay);
        return () => clearTimeout(timeout);
    }, [type, delay]);

    useFrame((_, delta) => {
        if (!ref.current) return;

        const targetY = dropped ? position[1] : 3.2;
        ref.current.position.y = THREE.MathUtils.lerp(
            ref.current.position.y,
            targetY,
            delta * 5
        );

        ref.current.rotation.x += delta * 1.2;
        ref.current.rotation.y += delta * 0.9;
    });

    if (type === "blueberries") {
        return (
            <group ref={ref} position={[position[0], 3.2, position[2]]}>
                {[0, 1, 2].map((i) => (
                    <mesh
                        key={i}
                        position={[i * 0.12 - 0.12, 0, (i % 2) * 0.08]}
                        castShadow
                    >
                        <sphereGeometry args={[0.09, 32, 16]} />
                        <meshPhysicalMaterial
                            color="#283d9b"
                            roughness={0.45}
                            clearcoat={0.4}
                        />
                    </mesh>
                ))}
            </group>
        );
    }

    if (type === "pomegranate") {
        return (
            <group ref={ref} position={[position[0], 3.2, position[2]]}>
                {Array.from({ length: 6 }).map((_, i) => (
                    <mesh
                        key={i}
                        position={[
                            Math.cos(i) * 0.12,
                            Math.sin(i * 1.7) * 0.04,
                            Math.sin(i) * 0.12,
                        ]}
                        castShadow
                    >
                        <sphereGeometry args={[0.055, 24, 12]} />
                        <meshPhysicalMaterial
                            color="#a60822"
                            roughness={0.25}
                            clearcoat={0.75}
                        />
                    </mesh>
                ))}
            </group>
        );
    }

    if (type === "strawberry") {
        return (
            <mesh ref={ref} position={[position[0], 3.2, position[2]]} castShadow>
                <sphereGeometry args={[0.14, 32, 16]} />
                <meshPhysicalMaterial color="#e11d48" roughness={0.35} clearcoat={0.45} />
            </mesh>
        );
    }

    return (
        <group ref={ref} position={[position[0], 3.2, position[2]]}>
            {Array.from({ length: 12 }).map((_, i) => (
                <mesh
                    key={i}
                    position={[
                        (Math.random() - 0.5) * 0.75,
                        0,
                        (Math.random() - 0.5) * 0.5,
                    ]}
                    rotation={[
                        Math.random() * Math.PI,
                        Math.random() * Math.PI,
                        Math.random() * Math.PI,
                    ]}
                    castShadow
                >
                    <cylinderGeometry args={[0.012, 0.012, 0.16, 12]} />
                    <meshStandardMaterial
                        color={
                            ["#ef4444", "#facc15", "#22c55e", "#38bdf8", "#a855f7"][i % 5]
                        }
                    />
                </mesh>
            ))}
        </group>
    );
}

function Toppings({ selectedToppings }) {
    const positions = [
  [-0.32, 0.55, 0.48],
  [0.28, 0.58, 0.44],
  [0.02, 0.78, 0.46],
  [-0.04, 0.42, 0.55],
];

    return (
        <>
            {selectedToppings.map((item, index) => (
                <ToppingMesh
                    key={item.id}
                    type={item.id}
                    position={positions[index] || [0, 1, 0.5]}
                    delay={index * 120}
                />
            ))}
        </>
    );
}

function SceneContent({ flavour, selectedToppings }) {
    return (
        <>
            <color attach="background" args={["#ffffff"]} />

            <ambientLight intensity={1.1} />
            <directionalLight
                position={[4, 6, 4]}
                intensity={2.2}
                castShadow
                shadow-mapSize={[2048, 2048]}
            />
            <pointLight position={[-3, 3, 4]} intensity={1.4} color="#78bff0" />
            <pointLight position={[3, 1, 2]} intensity={1.1} color="#b84cc2" />

            <Float speed={1.05} rotationIntensity={0.025} floatIntensity={0.04}>
                <group rotation={[0.02, -0.08, 0]} position={[0, -0.1, 0]} scale={[0.4, 0.6, 0.58]}>
                    <YogurtSwirl flavour={flavour} />
                    <PourStream flavour={flavour} />
                    <Toppings selectedToppings={selectedToppings} />
                </group>
            </Float>

            <ContactShadows
                position={[0, -2.15, 0]}
                opacity={0.35}
                scale={6}
                blur={2.6}
                far={4}
            />

            <Environment preset="studio" />

            <OrbitControls
                enableZoom={false}
                enablePan={false}
                minPolarAngle={Math.PI / 2.5}
                maxPolarAngle={Math.PI / 2.05}
            />
        </>
    );
}

export default function FroyoScene({ flavour, selectedToppings }) {
    return (
        <Canvas
            shadows
            camera={{
                position: [0, 1.25, 5.2],
                fov: 38,
            }}
            gl={{
                antialias: true,
                alpha: true,
            }}
        >
            <SceneContent
                flavour={flavour}
                selectedToppings={selectedToppings}
            />
        </Canvas>
    );
}