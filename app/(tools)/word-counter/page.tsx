import type { Metadata } from 'next';
import Link from 'next/link';
import { generateToolSchema } from '@/lib/schema';
import WordCounter from '@/tools/word-counter/WordCounter';
import { meta } from '@/tools/word-counter/meta';
import FAQSection from '@/components/ui/FAQSection';
import { absoluteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: meta.title },
  description: meta.description,
  keywords: meta.keywords,
  alternates: { canonical: meta.canonical },
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: absoluteUrl(meta.canonical),
    images: [{ url: meta.ogImage ?? '/og-default.jpg', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: meta.title,
    description: meta.description,
  },
};

export default function WordCounterPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateToolSchema(meta)) }}
      />

      <div className="mb-8">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-brand">
          Free text tool
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
          Word Counter
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
          {meta.description}
        </p>
      </div>

        <WordCounter />

        <section className="prose-section mt-12 max-w-3xl">
          <h2>How to Use the Word Counter</h2>
          <p>
            Paste or type your text into the box above and the counts update live as you write: words,
            characters with and without spaces, sentences, paragraphs, and an estimated reading time.
            There is no button to press and nothing is uploaded — the counting happens entirely in
            your browser, so drafts, essays, and confidential documents stay on your device.
          </p>
          <ol className="list-decimal pl-5 space-y-1">
            <li><strong>Paste your text</strong> from a document, email, or web page — or type directly.</li>
            <li><strong>Watch the counts</strong> update with every keystroke, including reading time.</li>
            <li><strong>Edit against your limit</strong> — trim or expand until the word or character count fits.</li>
          </ol>

          <h2>How the Counts Work</h2>
          <p>
            A &ldquo;word&rdquo; here is any run of characters separated by spaces or line breaks, which matches
            how word processors count in almost all cases. Hyphenated compounds such as
            &ldquo;well-written&rdquo; count as one word, and numbers count as words too. Character counts come
            in two flavours because different platforms measure differently: <strong>with spaces</strong> is
            what most social posts and meta descriptions use, while <strong>without spaces</strong> is the
            standard for translation pricing and some academic limits.
          </p>
          <p>
            Reading time assumes an average adult reading speed of about 200 words per minute for
            general English text. At that pace a 1,000-word article takes roughly 5 minutes to read,
            and a 1,500-word essay about 7–8 minutes. Speaking is slower — most people present at
            120–150 words per minute — so a 10-minute talk needs roughly 1,300 words of script, a
            useful rule of thumb when drafting presentations or video narration.
          </p>

          <h2>Common Word and Character Limits</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Essays and assignments</strong> — commonly 500, 1,000, or 2,000 words, often with a ±10% tolerance.</li>
            <li><strong>Social posts</strong> — X allows 280 characters; LinkedIn posts run to about 3,000 characters.</li>
            <li><strong>SEO titles and descriptions</strong> — titles display best around 50–60 characters, meta descriptions around 150–160.</li>
            <li><strong>Cover letters</strong> — typically 250–400 words; resumes usually one page, roughly 400–600 words.</li>
            <li><strong>Blog posts</strong> — short updates run 300–600 words, while in-depth guides often pass 1,500.</li>
          </ul>
          <p>
            One caution when pasting from PDFs or web pages: stray line breaks can split words or merge
            paragraphs, which skews sentence and paragraph counts slightly. The word and character
            totals stay reliable, but if paragraph structure matters, paste from the original document
            instead.
          </p>

          <FAQSection faqs={meta.faqs} />

          <div className="pt-8 border-t border-border mt-12">
            <h2>Related Tools</h2>
            <ul className="list-disc pl-5 mt-2 text-sm text-muted space-y-1">
              <li><Link href="/diff-checker" className="text-brand underline">Diff Checker</Link> — compare two versions of a text</li>
              <li><Link href="/resume-builder" className="text-brand underline">Resume Builder</Link></li>
              <li><Link href="/json-formatter" className="text-brand underline">JSON Formatter</Link></li>
            </ul>
          </div>
        </section>
      </>
    );
  }
