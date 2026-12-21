"use client";

import { useState } from "react";
import Image from "@/components/ui/Picture";
import { cn } from "@/lib/utils";

interface PhotoStackProps {
  photos: { id: string; src: string; alt: string }[];
  /** Photo to show; null keeps the last one shown. */
  activeId: string | null;
  sizes: string;
  className?: string;
}

/** Photos in one frame that cross-fade to the active item. */
export default function PhotoStack({ photos: all, activeId, sizes, className }: PhotoStackProps) {
  const photos = all.filter((photo) => photo.src);
  const [shownId, setShownId] = useState(photos[0]?.id);
  // Closing an item, or opening one without a photo, keeps the current photo.
  if (activeId && activeId !== shownId && photos.some((photo) => photo.id === activeId)) setShownId(activeId);
  if (photos.length === 0) return null;

  return (
    <div className={cn("relative w-full overflow-hidden rounded-16 bg-surface-2", className)}>
      {photos.map((photo) => (
        <Image
          key={photo.id}
          src={photo.src}
          alt={photo.alt}
          aria-hidden={photo.id === shownId ? undefined : "true"}
          fill
          sizes={sizes}
          className={cn("object-cover transition-opacity duration-500 ease-out motion-reduce:transition-none", photo.id === shownId ? "opacity-100" : "opacity-0")}
        />
      ))}
    </div>
  );
}
