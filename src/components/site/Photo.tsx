import Image from "next/image";

export function Photo({
  src,
  alt,
  width,
  height,
  priority = false,
  sizes = "(max-width: 800px) 100vw, 40vw",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className="shot" style={{ aspectRatio: `${width} / ${height}` }}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="shot-img"
        style={{ objectFit: "cover", objectPosition: "center top" }}
      />
    </div>
  );
}
