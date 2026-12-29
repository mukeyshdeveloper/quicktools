import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ConverterTool from '@/components/converters/ConverterTool';
import FAQSection from '@/components/ui/FAQSection';
import {
  CONVERTERS,
  convert,
  converterDescription,
  converterFaqs,
  converterTitle,
  formatNumber,
  getConverter,
  relatedConverters,
  tableFor,
} from '@/lib/converters';
import { SITE_NAME, absoluteUrl } from '@/lib/site';

/**
 * Programmatic converter pages: /kg-to-lbs, /cm-to-inches, ...
 * Static tool folders under app/(tools)/ take precedence over this
 * dynamic segment; unknown slugs 404 via notFound() below.
 */

export function generateStaticParams(): { converter: string }[] {
  return CONVERTERS.map((c) => ({ converter: c.slug }));
}

interface PageProps {
  params: Promise<{ converter: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { converter: slug } = await params;
  const c = getConverter(slug);
  if (!c) return {};
  const title = `${converterTitle(c)} – ${c.fromSymbol} to ${c.toSymbol} | ${SITE_NAME}`;
  const description = converterDescription(c);
  return {
    title: { absolute: title },
    description,
    keywords: [
      `${c.fromSymbol} to ${c.toSymbol}`,
      `${c.fromName.toLowerCase()} to ${c.toName.toLowerCase()}`,
      `convert ${c.fromSymbol} to ${c.toSymbol}`,
      `${c.fromSymbol} to ${c.toSymbol} converter`,
    ],
    alternates: { canonical: `/${c.slug}` },
    openGraph: {
      title,
      description,
      url: absoluteUrl(`/${c.slug}`),
      images: [{ url: '/og-default.jpg', width: 1200, height: 630 }],
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function ConverterPage({ params }: PageProps) {
  const { converter: slug } = await params;
  const c = getConverter(slug);
  if (!c) notFound();

  const faqs = converterFaqs(c);
  const table = tableFor(c);
  const related = relatedConverters(c);
  const reverse = c.reverseSlug ? getConverter(c.reverseSlug) : undefined;
  const one = formatNumber(convert(c, 1));
  const exampleInput = c.category === 'Temperature' ? 25 : 10;
  const exampleOutput = formatNumber(convert(c, exampleInput));

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: converterTitle(c),
      url: absoluteUrl(`/${c.slug}`),
      applicationCategory: 'UtilityApplication',
      operatingSystem: 'Web',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      description: converterDescription(c),
      inLanguage: 'en',
      publisher: { '@type': 'Organization', name: SITE_NAME, url: absoluteUrl('/') },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mb-8">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-brand">
          {c.category} converter
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
          {converterTitle(c)}
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
          Convert {c.fromName.toLowerCase()} ({c.fromSymbol}) to {c.toName.toLowerCase()} (
          {c.toSymbol}) instantly. 1 {c.fromSymbol} = {one} {c.toSymbol}.
        </p>
      </div>

      <ConverterTool converter={c} />

      <section className="prose-section mt-12">
        <h2>
          How to Convert {c.fromName} to {c.toName}
        </h2>
        {c.b === 0 ? (
          <p>
            To convert {c.fromName.toLowerCase()} to {c.toName.toLowerCase()}, multiply by{' '}
            <strong>{formatNumber(c.a)}</strong>:
          </p>
        ) : (
          <p>
            {c.fromName} and {c.toName} scales start at different zero points, so the conversion
            uses a formula with an offset:
          </p>
        )}
        <p>
          <strong>
            {c.toSymbol} = {c.fromSymbol} × {formatNumber(c.a)}
            {c.b !== 0 && ` ${c.b > 0 ? '+' : '−'} ${formatNumber(Math.abs(c.b))}`}
          </strong>
        </p>
        <p>
          Worked example: {exampleInput} {c.fromSymbol} × {formatNumber(c.a)}
          {c.b !== 0 && ` ${c.b > 0 ? '+' : '−'} ${formatNumber(Math.abs(c.b))}`} ={' '}
          <strong>
            {exampleOutput} {c.toSymbol}
          </strong>
          . Type any value into the converter above and the result updates instantly — no sign-up,
          and nothing leaves your browser.
        </p>
        {c.note && <p>{c.note}</p>}

        <h2>
          {c.fromName} to {c.toName} Conversion Table
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                <th className="border border-border bg-card px-4 py-2 text-left font-semibold text-text">
                  {c.fromName} ({c.fromSymbol})
                </th>
                <th className="border border-border bg-card px-4 py-2 text-left font-semibold text-text">
                  {c.toName} ({c.toSymbol})
                </th>
              </tr>
            </thead>
            <tbody>
              {table.map((row) => (
                <tr key={row.input}>
                  <td className="border border-border px-4 py-2">{formatNumber(row.input)}</td>
                  <td className="border border-border px-4 py-2">{formatNumber(row.output)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <FAQSection faqs={faqs} />

        <h2>Related Converters</h2>
        <ul className="list-disc pl-5">
          {reverse && (
            <li>
              <Link href={`/${reverse.slug}`}>
                {reverse.fromName} to {reverse.toName} Converter
              </Link>{' '}
              — the reverse conversion
            </li>
          )}
          {related.map((r) => (
            <li key={r.slug}>
              <Link href={`/${r.slug}`}>
                {r.fromName} to {r.toName} Converter
              </Link>
            </li>
          ))}
          <li>
            <Link href="/unit-converter">Unit Converter</Link> — all categories in one tool
          </li>
        </ul>
      </section>
    </>
  );
}
