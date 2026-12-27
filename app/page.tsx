import Link from "next/link";
import FlockFeature from "@/components/FlockFeature";
import LatestStories from "@/components/LatestStories";
import StoryVisual from "@/components/StoryVisual";
import { articles, records, type Article } from "@/lib/content";

function StoryMeta({ article }: { article: Article }) {
  return (
    <p className="mag-meta">
      <span>By {article.author}</span>
      <span>{article.date}</span>
      <span>{article.readTime}</span>
    </p>
  );
}

export default function Home() {
  const feature = articles[0];
  const secondary = articles.slice(1, 3);
  const latest = articles.slice(3, 7);

  return (
    <main className="mag-homepage">
      <section className="shell mag-hero" aria-labelledby="lead-story-title">
        <article className="mag-lead">
          <Link
            className="mag-lead-media"
            href={`/articles/${feature.slug}`}
            aria-label={`Read ${feature.title}`}
          >
            <StoryVisual
              article={feature}
              priority
              variantIndex={0}
              sizes="(max-width: 900px) 100vw, 68vw"
            />
          </Link>
          <div className="mag-lead-copy">
            <p className="mag-kicker">{feature.eyebrow}</p>
            <h1 id="lead-story-title">
              <Link href={`/articles/${feature.slug}`}>{feature.title}</Link>
            </h1>
            <p className="mag-dek">{feature.dek}</p>
            <StoryMeta article={feature} />
          </div>
        </article>

        <div className="mag-secondary-rail" aria-label="More top stories">
          {secondary.map((article, index) => (
            <article className="mag-secondary-card" key={article.slug}>
              <Link
                className="mag-secondary-media"
                href={`/articles/${article.slug}`}
                aria-label={`Read ${article.title}`}
              >
                <StoryVisual
                  article={article}
                  variantIndex={index + 1}
                  sizes="(max-width: 620px) 116px, 32vw"
                />
              </Link>
              <div>
                <p className="mag-kicker">{article.eyebrow}</p>
                <h2>
                  <Link href={`/articles/${article.slug}`}>
                    {article.title}
                  </Link>
                </h2>
                <StoryMeta article={article} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mag-watchline" aria-label="The Watch Desk">
        <div className="shell mag-watchline-inner">
          <p>
            <span aria-hidden="true" /> The Watch Desk
          </p>
          <strong>Documents first. Decisions traced. Evidence published.</strong>
          <Link href="/records">
            Search {records.length} featured records{" "}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="shell mag-latest">
        <div className="mag-section-heading">
          <div>
            <p>Latest reporting</p>
            <h2>News that belongs to you</h2>
          </div>
          <Link href="/local">
            All local stories <span aria-hidden="true">→</span>
          </Link>
        </div>
        <LatestStories articles={latest} />
      </section>

      <FlockFeature />

      <section
        className="shell mag-public-tools"
        aria-label="Public records and citizen resources"
      >
        <article className="mag-tool-card mag-tool-records">
          <p className="mag-kicker">The public record</p>
          <h2>Read the receipts.</h2>
          <p>
            Search the contracts, audit logs, correspondence, policies, meeting
            packets, and records behind our reporting.
          </p>
          <Link href="/records">
            Explore {records.length} featured records{" "}
            <span aria-hidden="true">→</span>
          </Link>
          <div className="mag-file-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
        </article>
        <article className="mag-tool-card mag-tool-citizen">
          <p className="mag-kicker">Citizen resources</p>
          <h2>Put public rights to work.</h2>
          <p>
            Use practical guides, request templates, meeting tools, and
            plain-language explanations built for Georgians.
          </p>
          <Link href="/citizen-resources">
            Use the civic toolkit <span aria-hidden="true">→</span>
          </Link>
          <div className="mag-rights-mark" aria-hidden="true">
            <span>
              YOUR
              <br />
              RIGHTS
            </span>
          </div>
        </article>
      </section>
    </main>
  );
}
