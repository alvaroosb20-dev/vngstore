import Image from "next/image";
import Link from "next/link";

/** Logotipo oficial de VNG Store (public/brand/logo.png, 652×310). Se muestra sin alterar sus proporciones. */
const RATIO = 652 / 310;
const HEIGHTS = { sm: 40, md: 46, lg: 110 } as const;

export function Logo({ className = "", size = "md", link = true }: { className?: string; size?: keyof typeof HEIGHTS; link?: boolean }) {
  const h = HEIGHTS[size];
  const img = (
    <Image
      src="/brand/logo.png"
      alt="VNG Store"
      width={Math.round(h * RATIO)}
      height={h}
      priority={size !== "sm"}
      className="h-auto w-auto select-none"
      style={{ height: h, width: Math.round(h * RATIO) }}
    />
  );
  if (!link) return <span className={`inline-flex ${className}`}>{img}</span>;
  return (
    <Link href="/" aria-label="VNG Store — inicio" className={`inline-flex ${className}`}>
      {img}
    </Link>
  );
}
