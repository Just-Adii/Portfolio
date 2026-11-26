import { getImageProps } from "next/image";
import type { Picture } from "@/data/about";

type Props = {
  desktop: Picture;
  mobile: Picture;
  alt: string;
  desktopSizes: string;
  mobileSizes: string;
  eager?: boolean;
  className?: string;
};

/** One image, two crops: only the one that suits the screen is downloaded. */
export function ArtPicture({ desktop, mobile, alt, desktopSizes, mobileSizes, eager, className }: Props) {
  const wide = getImageProps({ ...desktop, alt, sizes: desktopSizes, quality: 90 }).props;
  const { srcSet, sizes, ...rest } = getImageProps({
    ...mobile,
    alt,
    sizes: mobileSizes,
    quality: 90,
    loading: eager ? "eager" : "lazy",
  }).props;
  return (
    <picture>
      <source media="(min-width: 48rem)" srcSet={wide.srcSet} sizes={wide.sizes} width={desktop.width} height={desktop.height} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
      <img {...rest} srcSet={srcSet} sizes={sizes} className={className} draggable={false} />
    </picture>
  );
}
