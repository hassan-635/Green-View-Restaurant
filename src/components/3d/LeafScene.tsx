"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Float, MeshTransmissionMaterial, ContactShadows } from "@react-three/drei";
import { Suspense, Component, ReactNode, useState, useEffect } from "react";
import { Color } from "three";

class ErrorBoundary extends Component<{ children: ReactNode, fallback: ReactNode }, { hasError: boolean }> {
    constructor(props: any) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error: any) {
        return { hasError: true };
    }

    componentDidCatch(error: any, errorInfo: any) {
        console.error("WebGL Error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return this.props.fallback;
        }

        return this.props.children;
    }
}

function FloatingElement() {
    return (
        <Float floatIntensity={2} rotationIntensity={1.5} speed={1.5}>
            <mesh rotation={[0, 0, 0]} scale={2.5}>
                <torusKnotGeometry args={[1, 0.3, 128, 32]} />
                <MeshTransmissionMaterial
                    backside
                    backsideThickness={1}
                    thickness={0.5}
                    roughness={0.1}
                    transmission={1}
                    ior={1.5}
                    chromaticAberration={0.1}
                    anisotropy={0.3}
                    distortion={0.2}
                    distortionScale={0.3}
                    temporalDistortion={0.5}
                    color="#1a3c34"
                    background={new Color("#fefae0")}
                />
            </mesh>
        </Float>
    );
}

export default function LeafScene() {
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    if (!mounted) return <div className="w-full h-full min-h-[500px]" />;

    return (
        <div className="w-full h-full min-h-[500px] relative">
            <ErrorBoundary fallback={
                <div className="w-full h-full flex items-center justify-center bg-primary/5 rounded-3xl">
                    <p className="text-primary/50 font-playfair italic">3D Scene Unavailable</p>
                </div>
            }>
                <Canvas camera={{ position: [0, 0, 8], fov: 45 }} gl={{ alpha: true, antialias: true }}>
                    <ambientLight intensity={0.5} />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
                    <pointLight position={[-10, -10, -10]} intensity={0.5} color="#d4a373" />

                    <Suspense fallback={null}>
                        <Environment preset="city" />
                        <FloatingElement />
                        <ContactShadows position={[0, -3.5, 0]} opacity={0.4} scale={20} blur={2.5} far={4.5} />
                    </Suspense>
                </Canvas>
            </ErrorBoundary>
        </div>
    );
}
