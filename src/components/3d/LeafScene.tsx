"use client";

export default function LeafScene() {
    // Replaced 3D WebGL scene with lightweight 2D CSS animations
    // This resolves WebGL context errors and improves performance on all devices
    return (
        <div className="w-full h-full min-h-[500px] relative flex items-center justify-center overflow-hidden pointer-events-none">
            {/* Abstract Natural Gradient 1 */}
            <div className="absolute w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] bg-primary/10 rounded-full blur-[80px] animate-pulse"
                style={{ animationDuration: '4s' }} />

            {/* Abstract Natural Gradient 2 */}
            <div className="absolute w-[30vw] h-[30vw] max-w-[400px] max-h-[400px] bg-secondary/10 rounded-full blur-[60px] translate-x-12 translate-y-12" />

            {/* Subtle rotating element suggestion without 3D */}
            <div className="absolute w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] border border-primary/5 rounded-full animate-[spin_60s_linear_infinite]" />
        </div>
    );
}
