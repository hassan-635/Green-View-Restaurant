"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Float, ContactShadows, PresentationControls } from "@react-three/drei";

import { useTexture, Sparkles as SparklesDrei } from "@react-three/drei";

function RealisticPlate() {
    // Load the food texture
    const texture = useTexture("/hero_food_plate.png");

    return (
        <group>
            {/* Main Plate Mesh with Texture */}
            <mesh position={[0, 0, 0]} rotation={[0, 0, 0]} receiveShadow castShadow>
                {/* Circle geometry for the plate */}
                <circleGeometry args={[2.8, 64]} />
                <meshStandardMaterial
                    map={texture}
                    transparent
                    opacity={1}
                    roughness={0.2}
                    metalness={0.1}
                    side={2} // Double side
                />
            </mesh>

            {/* Fake ambient occlusion / shadow plane right below for depth perception if the texture works well */}
            <mesh position={[0, 0, -0.05]} receiveShadow>
                <circleGeometry args={[2.7, 64]} />
                <meshStandardMaterial color="#000000" transparent opacity={0.2} roughness={1} />
            </mesh>

            {/* Sparkles/Steam Effect for hot food vibe */}
            <SparklesDrei
                count={40}
                scale={4}
                size={6}
                speed={0.4}
                opacity={0.6}
                color="#fff"
                position={[0, 0, 0.5]}
            />
        </group>
    );
}

export default function FloatingDish() {
    return (
        <div className="w-full h-full min-h-[400px] relative" style={{ touchAction: 'none' }}>
            <Canvas shadows camera={{ position: [0, 3, 5], fov: 45, near: 0.1, far: 100 }} style={{ width: '100%', height: '100%' }}>
                <ambientLight intensity={0.8} />
                <spotLight position={[10, 10, 10]} angle={0.3} penumbra={1} intensity={2} castShadow />

                <PresentationControls
                    global
                    snap={false}
                    speed={1.5}
                    zoom={1}
                    rotation={[0, 0, 0]}
                    polar={[-Math.PI / 6, Math.PI / 6]} // Limit vertical tilt since it's a 2D plane texture
                    azimuth={[-Math.PI / 4, Math.PI / 4]}
                >
                    <Float rotationIntensity={0.5} floatIntensity={2} floatingRange={[-0.1, 0.1]} speed={2}>
                        {/* Initial rotation to face the camera nicely */}
                        <group rotation={[-Math.PI / 5, 0, 0]}>
                            <RealisticPlate />
                        </group>
                    </Float>
                </PresentationControls>

                <ContactShadows position={[0, -1.5, 0]} opacity={0.5} scale={10} blur={2} far={4} />
                <Environment preset="city" />
            </Canvas>
        </div>
    );
}
