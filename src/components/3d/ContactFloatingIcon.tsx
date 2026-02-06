"use client";

import { Float, PresentationControls, ContactShadows, Environment, Sparkles } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

function Envelope() {
    return (
        <group>
            {/* Envelope Body */}
            <mesh position={[0, 0, 0]} castShadow receiveShadow>
                <boxGeometry args={[3.2, 2.2, 0.2]} />
                <meshStandardMaterial color="#fefae0" roughness={0.4} metalness={0.1} />
            </mesh>

            {/* Envelope Flap (Triangle approximation using a cylinder/cone or rotated box) */}
            {/* Using a flattened cone for the triangular flap */}
            <mesh position={[0, 0.4, 0.11]} rotation={[0, 0, 0]} castShadow receiveShadow>
                <coneGeometry args={[1.6, 1.4, 4, 1, false, Math.PI / 4]} />
                {/* Math.PI/4 rotation on Y axis for logic, but easiest is just 4 segments rotated */}
                <meshStandardMaterial color="#faedcd" roughness={0.4} metalness={0.1} />
            </mesh>

            {/* Decorative Seal */}
            <mesh position={[0, -0.2, 0.15]} castShadow>
                <circleGeometry args={[0.3, 32]} />
                <meshStandardMaterial color="#e63946" roughness={0.3} metalness={0.2} />
            </mesh>

            {/* Particles */}
            <Sparkles count={30} scale={4} size={4} speed={0.4} opacity={0.5} color="#d4a373" />
        </group>
    );
}

export default function ContactFloatingIcon() {
    return (
        <div className="w-full h-full min-h-[400px] relative" style={{ touchAction: 'none' }}>
            <Canvas shadows camera={{ position: [0, 0, 6], fov: 45 }} style={{ width: '100%', height: '100%' }}>
                <ambientLight intensity={0.7} />
                <spotLight position={[10, 10, 10]} angle={0.3} penumbra={1} intensity={1.5} castShadow />

                <Suspense fallback={null}>
                    <PresentationControls
                        global
                        snap={false}
                        speed={1.5}
                        zoom={1}
                        rotation={[0, 0, 0]}
                        polar={[-Math.PI / 4, Math.PI / 4]}
                        azimuth={[-Math.PI / 4, Math.PI / 4]}
                    >
                        <Float rotationIntensity={0.8} floatIntensity={2} floatingRange={[-0.2, 0.2]} speed={2}>
                            {/* Slight tilt to look better */}
                            <group rotation={[0.2, 0.2, 0]}>
                                <Envelope />
                            </group>
                        </Float>
                    </PresentationControls>
                </Suspense>

                <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
                <Environment preset="city" />
            </Canvas>
        </div>
    );
}
