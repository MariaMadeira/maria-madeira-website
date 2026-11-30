import { Fragment } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Seo from "../components/Seo";
import RelatedLinks, { RELATED } from "../components/RelatedLinks";
import AuthorBio from "../components/AuthorBio";
import Byline from "../components/Byline";
import { useLang } from "../hooks/useLang";
import type { Lang } from "../lib/i18n";
import { blogPostingNode, breadcrumbNode, faqNode, withEntities } from "../lib/schema";
import COPY from "../i18n/blogWhatIsAeo";
import { searchConsole } from "../i18n/en/blogWhatIsAeo";
import type { Para, Rich } from "../i18n/en/blogWhatIsAeo";

/* Renders /blog/what-is-aeo and /pt/blog/o-que-e-aeo from
   src/i18n/blogWhatIsAeo.ts. Dates, styles and links live here. */
const OG_IMAGE = "/og/og-blog-aeo.png";
/* Per language. English: the July 2026 dates the post has always shown.
   Portuguese: the commit that put /pt/blog/o-que-e-aeo live, and the last
   one that changed its text (git log src/i18n/pt/blogWhatIsAeo.ts). Bump
   MODIFIED, in the language that changed, with the visible text. The byline
   renders these same strings, so page and schema always agree. */
const PUBLISHED = { en: "2026-07-13", pt: "2026-10-19T18:35:44+01:00" };
const MODIFIED = { en: "2026-11-30", pt: "2026-11-02" };

/* BlogPosting in both languages. FAQ drives both the visible section and the
   FAQPage schema, so they can't drift. */
function articleJsonLd(lang: Lang) {
    const t = COPY[lang];
    const blogPath = lang === "pt" ? "/pt/blog" : "/blog";
    return withEntities([
        blogPostingNode({
            path: t.path,
            headline: t.headline,
            description: t.description,
            datePublished: PUBLISHED[lang],
            dateModified: MODIFIED[lang],
            image: OG_IMAGE,
            lang,
        }),
        faqNode(t.path, lang, t.faqs),
        breadcrumbNode(lang, [[t.crumbs.blog, blogPath], [t.crumbs.page, t.path]]),
    ]);
}

const ARTICLE_JSON_LD = { en: articleJsonLd("en"), pt: articleJsonLd("pt") };

// Shared prose styles for the reading column.
const P = { color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: 1.85, marginBottom: "1.25rem" } as const;
const H2 = { fontSize: "1.6rem", marginTop: "3rem", marginBottom: "1.25rem", lineHeight: 1.25 } as const;
const strong = { color: "var(--text-primary)" };
const linkStyle = { color: "var(--accent-text)", fontWeight: 600 };
// Shared "liftable block" callout: the definition and the five-question test
// both use this so the article's two quotable blocks read as one pattern.
const calloutBox = { background: "var(--accent-glow)", border: "1px solid var(--border-color)", borderLeft: "4px solid var(--accent-secondary)", borderRadius: "16px", padding: "clamp(1.5rem, 4vw, 2.5rem)" } as const;

export default function BlogWhatIsAEO() {
    const { lang, to } = useLang();
    const t = COPY[lang];
    /* Text with inline links, each link resolved for the page's language. */
    const rich = (r: Rich) => r.map((seg, i) =>
        typeof seg === "string" ? <Fragment key={i}>{seg}</Fragment> : <Link key={i} to={to(seg.to)} style={linkStyle}>{seg.text}</Link>,
    );
    const para = (p: Para, i: number) => (
        <p key={i} style={P}>{p.lead && <><strong style={strong}>{p.lead}</strong> </>}{rich(p.text)}</p>
    );
    return (
        <div className="container animate-fade-in" style={{ paddingTop: "6rem", paddingBottom: "6rem" }}>
            <Seo
                title={t.title}
                description={t.description}
                path={t.path}
                ogImage={OG_IMAGE}
                ogType="article"
                jsonLd={ARTICLE_JSON_LD[lang]}
            />

            <article style={{ maxWidth: "760px", margin: "0 auto" }}>
                <Link to={to("/blog")} style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.95rem", color: "var(--accent-text)", marginBottom: "2rem", fontWeight: 500 }}>
                    <ArrowLeft size={16} /> {t.back}
                </Link>

                <p style={{ textTransform: "uppercase", letterSpacing: "0.2em", fontSize: "0.8rem", color: "var(--accent-text)", fontWeight: 600, marginBottom: "1rem" }}>
                    {t.category}
                </p>
                <h1 className="section-title" style={{ textAlign: "left", marginBottom: "1.25rem" }}>
                    {t.headline}
                </h1>

                <Byline published={PUBLISHED[lang]} modified={MODIFIED[lang]} readTime={t.readTime} />

                <blockquote style={{ ...calloutBox, margin: "0 0 1.25rem" }}>
                    {[t.definition].flat().map((d, i, all) => (
                        <p key={i} style={{ fontSize: "1.15rem", lineHeight: 1.7, color: "var(--text-primary)", fontWeight: 500, margin: i < all.length - 1 ? "0 0 1rem" : 0 }}>
                            {d}
                        </p>
                    ))}
                </blockquote>
                <p style={P}>
                    {t.intro}
                </p>

                <h2 style={H2}>{t.terms.h2}</h2>
                {t.terms.paras.map(para)}

                <h2 style={H2}>{t.whyNow.h2}</h2>
                {t.whyNow.paras.map(para)}

                <h2 style={H2}>{t.work.h2}</h2>
                {t.work.paras.map(para)}

                {lang === "en" && (
                    <>
                        <h2 style={H2}>{searchConsole.h2}</h2>
                        {searchConsole.paras.map(para)}
                    </>
                )}

                <h2 style={H2}>{t.example.h2}</h2>
                {t.example.paras.map(para)}

                <h2 style={H2}>{t.start.h2}</h2>
                <p style={P}>{t.start.intro}</p>
                <ol style={{ ...P, paddingLeft: "1.25rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {t.start.steps.map((s) => (
                        <li key={s.lead}><strong style={strong}>{s.lead}</strong> {s.text}</li>
                    ))}
                </ol>

                <div style={{ ...calloutBox, marginTop: "0.5rem", marginBottom: "1.25rem" }}>
                    <h3 style={{ fontSize: "1.2rem", margin: "0 0 0.75rem", color: "var(--text-primary)" }}>{t.test.h3}</h3>
                    <p style={{ color: "var(--text-secondary)", lineHeight: 1.7, margin: "0 0 1.25rem" }}>
                        {t.test.intro}
                    </p>
                    <ol style={{ margin: 0, paddingLeft: "1.25rem", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                        {t.test.questions.map((q) => (
                            <li key={q} style={{ color: "var(--text-primary)", fontWeight: 500, lineHeight: 1.5 }}>"{q}"</li>
                        ))}
                    </ol>
                    <p style={{ color: "var(--text-secondary)", fontStyle: "italic", lineHeight: 1.7, margin: "1.25rem 0 0" }}>
                        {t.test.close}
                    </p>
                </div>

                {t.afterTest.map((r, i) => <p key={i} style={P}>{rich(r)}</p>)}

                <h2 style={H2}>{t.faqTitle}</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "2rem", marginTop: "1.5rem" }}>
                    {t.faqs.map((f) => (
                        <div key={f.q}>
                            <h3 style={{ fontSize: "1.2rem", marginBottom: "0.75rem", color: "var(--text-primary)" }}>{f.q}</h3>
                            <p style={{ color: "var(--text-secondary)", lineHeight: 1.85, margin: 0 }}>{f.a}</p>
                        </div>
                    ))}
                </div>

                <RelatedLinks
                    className="related-links--open"
                    items={[
                        { kicker: RELATED.service, to: "/services/aeo", label: t.relatedService },
                        ...t.related.map((r) => ({ kicker: RELATED.reading, ...r })),
                    ]}
                />

                <AuthorBio />
            </article>
        </div>
    );
}
