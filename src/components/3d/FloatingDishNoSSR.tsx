"use client";

import dynamic from "next/dynamic";

const FloatingDish = dynamic(() => import("./FloatingDish"), { ssr: false });

export default function FloatingDishNoSSR(props: any) {
    return <FloatingDish {...props} />;
}
