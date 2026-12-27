"use client";

import Link from "next/link";
import { useState } from "react";
import StoryVisual from "@/components/StoryVisual";
import type { Article } from "@/lib/content";

function StoryMeta({ article }: { article: Article }) {
  return (
    <p className="mag-meta">
      <span>By {article.author}</span>
      <span>{article.date}</span>
      <span>{article.readTime}</span>
    </p>
  );
}

export default function LatestStories({ articles }: { articles: Article[] }) {
  const [expanded, setExpanded] = useState(false);
  const hiddenCount = Math.max(articles.length - 3, 0);

  return (
    <>
      <div className={`mag-story-grid ${expanded ? "is-expanded" : ""}`}>
        {articles.map((article, index) => (
          <article className="mag-story-card" key={article.slug}>
            <Link
              className="mag-story-media"
              href={`/articles/${article.slug}`}
              aria-label={`Read ${article.title}`}
            >
              <StoryVisual
                article={article}
                variantIndex={index}
                sizes="(max-width: 620px) 100vw, 32vw"
              />
            </Link>
            <p className="mag-kicker">{article.eyebrow}</p>
            <h3>
              <Link href={`/articles/${article.slug}`}>{article.title}</Link>
            </h3>
            <p className="mag-card-dek">{article.dek}</p>
            <StoryMeta article={article} />
          </article>
        ))}
      </div>

      {hiddenCount > 0 ? (
        <div className="mag-more-row">
          <button
            type="button"
            className="mag-more-button"
            aria-expanded={expanded}
            onClick={() => setExpanded((value) => !value)}
          >
            {expanded
              ? "Show fewer stories"
              : `More stories (${hiddenCount})`}
            <span aria-hidden="true">{expanded ? "↑" : "↓"}</span>
          </button>
        </div>
      ) : null}
    </>
  );
}
