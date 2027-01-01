import { getImageProps } from "next/image";

type Props = {
  className: string;
  alt: string;
  wide: { src: string; sizes: string };
  /** A narrower crop of the same artwork, so phones don't download the parts they never show. */
  narrow: { src: string; sizes: string; media: string };
  loading: "eager" | "lazy";
};

export default function Artwork({ className, alt, wide, narrow, loading }: Props) {
  const { props: { srcSet: narrowSet } } = getImageProps({ src: narrow.src, sizes: narrow.sizes, alt, fill: true });
  const { props } = getImageProps({
    src: wide.src, sizes: wide.sizes, alt, fill: true, loading,
    fetchPriority: loading === "eager" ? "high" : undefined,
  });

  return (
    // These display values keep the wrapper and source from taking up rows in the hero's grid.
    <picture style={{ display: "contents" }}>
      <source media={narrow.media} srcSet={narrowSet} sizes={narrow.sizes} style={{ display: "none" }} />
      <img {...props} alt={alt} className={className} />
    </picture>
  );
}
