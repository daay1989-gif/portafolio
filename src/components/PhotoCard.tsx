"use client";

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { asset } from "@/lib/asset";
import { useTilt } from "@/lib/use-tilt";

// Foto en una placa 3D con grosor: se inclina hacia el mouse (o con el giroscopio, o flota sola) y
// las esquinas del visor van por delante, así que se separan de la foto al girar. Encima: tinte
// acero, líneas de barrido y un reflejo que sigue al puntero. Sin foto muestra las iniciales en una
// placa del mismo estilo. El ancho lo da `className`.
export function PhotoCard({
  src,
  initials,
  alt,
  priority = false,
  className = "",
}: {
  src?: string;
  initials?: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useTilt(ref, { max: 16 });

  return (
    <figure ref={ref} className={`relative [perspective:900px] ${className}`}>
      <div
        className="photo-card-inner relative [transform-style:preserve-3d]"
        style={{ "--thick": "6px", "--edge": "#1d2534" } as CSSProperties}
      >
        <div className="relative overflow-hidden rounded-md border border-border-strong bg-card">
          {src ? (
            <Image
              src={asset(src)}
              alt={alt}
              width={640}
              height={640}
              preload={priority}
              sizes="96px"
              className="aspect-[4/5] w-full object-cover object-[50%_30%] contrast-[1.12] brightness-[0.92] grayscale"
            />
          ) : (
            <div
              role="img"
              aria-label={alt}
              className="flex aspect-[4/5] w-full items-center justify-center bg-[radial-gradient(circle_at_30%_20%,#1b2638,#0b0f17_72%)] font-display text-[1.55rem] font-medium tracking-[-0.05em] text-accent [font-stretch:87.5%] sm:text-[1.7rem]"
            >
              {initials}
            </div>
          )}
          <span aria-hidden="true" className="photo-tint absolute inset-0" />
          <span aria-hidden="true" className="scanlines absolute inset-0" />
          <span aria-hidden="true" className="photo-glare absolute inset-0" />
        </div>

        {/* Grosor de la placa */}
        <span aria-hidden="true" className="slab-edge slab-edge-t" />
        <span aria-hidden="true" className="slab-edge slab-edge-r" />
        <span aria-hidden="true" className="slab-edge slab-edge-b" />
        <span aria-hidden="true" className="slab-edge slab-edge-l" />

        <span aria-hidden="true" className="hud-corners absolute -inset-1.5 [transform:translateZ(30px)]" />
      </div>
    </figure>
  );
}
