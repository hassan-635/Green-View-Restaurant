"use client";

import dynamic from "next/dynamic";

const ContactFloatingIcon = dynamic(() => import("./ContactFloatingIcon"), { ssr: false });

export default function ContactFloatingIconNoSSR() {
    return <ContactFloatingIcon />;
}
