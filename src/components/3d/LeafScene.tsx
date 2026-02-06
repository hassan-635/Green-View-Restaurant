"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Sparkles, PerspectiveCamera } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function Leaf({ position, rotation, scale, color }: { position: [number, number, number], rotation: [number, number, number], scale: number, color: string }) {
    // Create a simple leaf shape using THREE.Shape
    const shape = useMemo(() => {
        const _shape = new THREE.Shape();
        _shape.moveTo(0, 0);
        _shape.bezierCurveTo(0.5, 0.5, 0.5, 2, 0, 3);
        _shape.bezierCurveTo(-0.5, 2, -0.5, 0.5, 0, 0);
        return _shape;
    }, []);

    return (
        <Float
            speed={1.5} // Animation speed
            rotationIntensity={2} // XYZ rotation intensity
            floatIntensity={2} // Up/down float intensity
            floatingRange={[-1, 1]}
        >
            <mesh position={position} rotation={rotation} scale={scale}>
                <shapeGeometry args={[shape]} />
                <meshStandardMaterial
                    color={color}
                    transparent
                    opacity={0.8}
                    side={THREE.DoubleSide}
                    roughness={0.4}
                    metalness={0.1}
                />
            </mesh>
        </Float>
    );
}

function Leaves() {
    // Generate random leaves
    const leaves = useMemo(() => {
        return new Array(20).fill(0).map((_, i) => ({
            position: [
                (Math.random() - 0.5) * 15, // x
                (Math.random() - 0.5) * 10,  // y
                (Math.random() - 0.5) * 8 - 2   // z
            ] as [number, number, number],
            rotation: [
                Math.random() * Math.PI,
                Math.random() * Math.PI,
                Math.random() * Math.PI
            ] as [number, number, number],
            scale: 0.2 + Math.random() * 0.3,
            color: Math.random() > 0.5 ? "#1a3c34" : "#d4a373" // Primary or Secondary color
        }));
    }, []);

    return (
        <group>
            {leaves.map((props, i) => (
                <Leaf key={i} {...props} />
            ))}
        </group>
    );
}

export default function LeafScene() {
    return (
        <div className="w-full h-full absolute inset-0 z-0">
            <Canvas dpr={[1, 2]}>
                <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={50} />
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
                <pointLight position={[-10, -10, -10]} intensity={0.5} />
                
                <Leaves />
                
                <Sparkles 
                    count={50} 
                    scale={12} 
                    size={4} 
                    speed={0.4} 
                    opacity={0.5}
                    color="#fefae0"
                />
                
                <Environment preset="forest" />
            </Canvas>
        </div>
    );
}
