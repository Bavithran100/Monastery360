import { ImgHTMLAttributes, useState } from "react";

const FALLBACK = "/placeholder.svg";

export default function ImageWithFallback(
  props: ImgHTMLAttributes<HTMLImageElement> & { fallbackSrc?: string },
) {
  const { fallbackSrc = FALLBACK, alt = "", ...rest } = props;
  const [src, setSrc] = useState<string | undefined>(
    typeof rest.src === "string" ? rest.src : undefined,
  );
  return (
    // eslint-disable-next-line jsx-a11y/alt-text
    <img
      {...rest}
      alt={alt}
      src={src}
      loading={rest.loading ?? "lazy"}
      decoding="async"
      onError={() => setSrc(fallbackSrc)}
    />
  );
}
