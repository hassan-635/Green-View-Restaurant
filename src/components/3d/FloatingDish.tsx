"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, ContactShadows } from "@react-three/drei";
import { useTexture, Sparkles as SparklesDrei } from "@react-three/drei";
import { useRef, useEffect, useState } from "react";
import * as THREE from "three";

function RealisticPlate() {
    // Load the food texture
    const texture = useTexture("/hero_food_plate.png");

    return (
        <group>
            {/* Main Plate Mesh with Texture */}
            <mesh position={[0, 0, 0]} rotation={[0, 0, 0]} receiveShadow castShadow>
                {/* Circle geometry for the plate */}
                <circleGeometry args={[2.28, 64]} />
                <meshStandardMaterial
                    map={texture}
                    transparent
                    opacity={1}
                    roughness={0.2}
                    metalness={0.1}
                    side={2} // Double side
                />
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

function DishGroup({ scale = 1 }: { scale?: number }) {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (!groupRef.current) return;

        // Mouse position: x and y are normalized between -1 and 1
        const { x, y } = state.pointer;

        // Target rotation based on mouse position
        // Rotate around Y axis for left/right (x)
        // Rotate around X axis for up/down (y) - inverted to follow naturally
        const targetRotationX = -y * 0.5; // Max 0.5 rad tilt up/down
        const targetRotationY = x * 0.5;  // Max 0.5 rad tilt left/right

        // Target position based on mouse position (Parallax effect)
        const targetPositionX = x * 0.8; // Move horizontally
        const targetPositionY = y * 0.8; // Move vertically

        // Smoothly interpolate including position and rotation
        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -Math.PI / 5 + targetRotationX, 0.1);
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotationY, 0.1);

        groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetPositionX, 0.1);
        groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetPositionY, 0.1);
    });

    return (
        <group ref={groupRef} scale={scale}>
            <RealisticPlate />
        </group>
    );
}

export default function FloatingDish({ scale = 1 }: { scale?: number }) {
    // Responsive scale state
    const [responsiveScale, setResponsiveScale] = useState(scale);

    useEffect(() => {
        // Adjust scale for mobile devices
        const handleResize = () => {
            if (window.innerWidth < 768) {
                setResponsiveScale(scale * 0.7); // Scale down on mobile
            } else {
                setResponsiveScale(scale);
            }
        };

        // Initial check
        handleResize();

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [scale]);

    return (
        <div className="w-full h-full min-h-[300px] md:min-h-[400px] relative" style={{ touchAction: 'none' }}>
            <Canvas shadows camera={{ position: [0, 3, 5], fov: 45, near: 0.1, far: 100 }} style={{ width: '100%', height: '100%' }}>
                <ambientLight intensity={0.8} />
                <spotLight position={[10, 10, 10]} angle={0.3} penumbra={1} intensity={2} castShadow />

                <Float rotationIntensity={0.2} floatIntensity={1} floatingRange={[-0.1, 0.1]} speed={2}>
                    <DishGroup scale={responsiveScale} />
                </Float>

                <ContactShadows position={[0, -1.5, 0]} opacity={0.5} scale={10} blur={2} far={4} />
                <Environment preset="city" />
            </Canvas>
        </div>
    );
}
