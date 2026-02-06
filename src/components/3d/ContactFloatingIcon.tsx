"use client";

import {
    Float,
    PresentationControls,
    ContactShadows,
    Environment,
    Sparkles,
} from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

function ContactNatureIcon() {
    return (
        <group frustumCulled={false}>
            {/* Ceramic Base */}
            <mesh castShadow receiveShadow>
                <cylinderGeometry args={[1.6, 1.6, 0.25, 64]} />
                <meshStandardMaterial
                    color="#dde6da"
                    roughness={0.8}
                    metalness={0.05}
                />
            </mesh>

            {/* Brass Ring */}
            <mesh position={[0, 0.13, 0]}>
                <torusGeometry args={[1.35, 0.04, 16, 64]} />
                <meshStandardMaterial
                    color="#c2a14d"
                    roughness={0.3}
                    metalness={0.9}
                />
            </mesh>

            {/* Leaf Mark (Abstract Contact Symbol) */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.14, 0]}>
                <coneGeometry args={[0.45, 0.9, 32]} />
                <meshStandardMaterial
                    color="#2f5d50"
                    roughness={0.6}
                    metalness={0.15}
                />
            </mesh>

            {/* Soft Organic Particles */}
            <Sparkles
                count={12}
                scale={3}
                size={1.2}
                speed={0.1}
                opacity={0.3}
                color="#a7c4a0"
            />
        </group>
    );
}

export default function ContactFloatingIcon() {
    return (
        <div
            className="w-full h-full min-h-[360px] relative"
            style={{ touchAction: "none" }}
        >
            <Canvas
                shadows
                camera={{ position: [0, 3, 5], fov: 40 }}
                style={{ width: "100%", height: "100%" }}
            >
                {/* Natural Light */}
                <ambientLight intensity={0.85} />

                <spotLight
                    position={[5, 6, 5]}
                    angle={0.4}
                    penumbra={1}
                    intensity={1.4}
                    castShadow
                />

                {/* Gentle rim light */}
                <directionalLight
                    position={[-4, 3, -4]}
                    intensity={0.5}
                />

                <Suspense fallback={null}>
                    <PresentationControls
                        global
                        snap
                        speed={0.6}
                        zoom={1}
                        rotation={[0, 0, 0]}
                        polar={[-Math.PI / 10, Math.PI / 10]}
                        azimuth={[-Math.PI / 8, Math.PI / 8]}
                    >
                        <Float
                            rotationIntensity={0.1}
                            floatIntensity={0.4}
                            floatingRange={[-0.05, 0.05]}
                            speed={0.6}
                        >
                            <ContactNatureIcon />
                        </Float>
                    </PresentationControls>
                </Suspense>

                <ContactShadows
                    position={[0, -1.8, 0]}
                    opacity={0.45}
                    scale={6}
                    blur={3}
                    far={3}
                />

                <Environment preset="forest" />
            </Canvas>
        </div>
    );
}
