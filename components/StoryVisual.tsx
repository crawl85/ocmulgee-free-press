import Image from "next/image";
import type { Article } from "@/lib/content";

const variants = ["ring", "bars", "arc", "frame"] as const;

export function artVariant(article: Article) {
  let hash = 0;
  for (let index = 0; index < article.slug.length; index += 1) {
    hash = (hash * 31 + article.slug.charCodeAt(index)) >>> 0;
  }
  return variants[hash % variants.length];
}

export default function StoryVisual({
  article,
  priority = false,
  sizes,
  variantIndex,
}: {
  article: Article;
  priority?: boolean;
  sizes: string;
  variantIndex?: number;
}) {
  const variant =
    typeof variantIndex === "number"
      ? variants[((variantIndex % variants.length) + variants.length) % variants.length]
      : artVariant(article);

  if (article.featuredImage) {
    return (
      <Image
        src={article.featuredImage}
        alt={article.featuredImageAlt || ""}
        fill
        priority={priority}
        sizes={sizes}
        unoptimized
      />
    );
  }

  return (
    <div
      className={`mag-editorial-art variant-${variant} accent-${article.accent}`}
      aria-hidden="true"
    >
      <span>{article.section}</span>
      <i />
      <b>OFP</b>
    </div>
  );
}
