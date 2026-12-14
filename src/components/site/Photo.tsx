import Image from "next/image";

export function Photo({
  src,
  alt,
  position = "center 22%",
  priority = false,
  sizes = "(max-width: 800px) 100vw, 33vw",
  frame = "portrait",
}: {
  src: string;
  alt: string;
  position?: string;
  priority?: boolean;
  sizes?: string;
  frame?: "portrait" | "stage" | "hero" | "fill";
}) {
  return (
    <div className={`shot shot-${frame}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="shot-img"
        style={{ objectFit: "cover", objectPosition: position }}
      />
    </div>
  );
}
