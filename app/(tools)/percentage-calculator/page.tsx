import type { Metadata } from 'next';
import Link from 'next/link';
import FAQSection from '@/components/ui/FAQSection';
import { meta } from '@/tools/percentage-calculator/meta';
import PercentageCalculator from '@/tools/percentage-calculator/PercentageCalculator';
import AdBanner from '@/components/layout/AdBanner';
import { generateToolSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: { absolute: meta.title },
  description: meta.description,
  keywords: meta.keywords,
  alternates: { canonical: meta.canonical },
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: meta.canonical,
    images: [{ url: meta.ogImage ?? '/og-default.jpg', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: meta.title, description: meta.description },
};

export default function PercentageCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateToolSchema(meta)) }} />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-8 text-center sm:text-left">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-brand">Calculator Utility</p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
            Percentage Calculator
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted sm:text-base max-w-2xl">{meta.description}</p>
        </div>

        <AdBanner slot={process.env.NEXT_PUBLIC_AD_SLOT_TOP!} className="mb-8" />
        <PercentageCalculator />
        <AdBanner slot={process.env.NEXT_PUBLIC_AD_SLOT_BOTTOM!} className="mt-12" />

        <section className="prose-section mt-16 max-w-4xl space-y-6">
          <div>
            <h2 className="text-xl font-bold text-text">How to Use This Percentage Calculator</h2>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              Percentages show up everywhere: sale discounts, exam scores, tips, tax, interest rates, and
              business growth. The trouble is that &ldquo;percentage&rdquo; questions come in three different
              shapes, and using the wrong one gives a confidently wrong answer. This calculator covers
              all three — pick the mode that matches your question, type the two numbers, and read the
              result instantly. Nothing leaves your browser.
            </p>
            <ol className="list-decimal pl-5 mt-2 text-sm text-muted space-y-2">
              <li><strong>What is X% of Y?</strong> — &ldquo;What is 15% of 240?&rdquo; Use this for discounts, tips, and tax amounts.</li>
              <li><strong>X is what percent of Y?</strong> — &ldquo;42 is what percent of 50?&rdquo; Use this for test scores and proportions.</li>
              <li><strong>Percentage increase or decrease</strong> — &ldquo;Sales went from 80 to 100 — how much did they grow?&rdquo; Use this for change over time.</li>
            </ol>
          </div>
          <div>
            <h2 className="text-xl font-bold text-text">The Three Formulas</h2>
            <ul className="list-disc pl-5 mt-2 text-sm text-muted space-y-2">
              <li><strong>Percent of a number:</strong> (X ÷ 100) × Y. Example: 15% of 240 = 0.15 × 240 = <strong>36</strong>.</li>
              <li><strong>What percent:</strong> (X ÷ Y) × 100. Example: 42 out of 50 = 0.84 × 100 = <strong>84%</strong>.</li>
              <li><strong>Percentage change:</strong> ((New − Old) ÷ Old) × 100. Example: 80 → 100 is (20 ÷ 80) × 100 = <strong>25% increase</strong>. Note the divisor is always the <em>original</em> value — dividing by the new value is the most common percentage mistake.</li>
            </ul>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              That last point explains a classic puzzle: a 50% increase followed by a 50% decrease does
              not bring you back to the start. Start at 100, add 50% and you get 150; take 50% off 150
              and you get 75, not 100. Each percentage is taken of a different base, so the two moves
              are not mirror images. The same effect is why a stock that falls 50% needs a 100% gain
              just to break even.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-text">Worked Examples</h2>
            <ul className="list-disc pl-5 mt-2 text-sm text-muted space-y-2">
              <li><strong>Sale price:</strong> a $80 jacket at 30% off — 30% of 80 is $24, so you pay $80 − $24 = <strong>$56</strong>.</li>
              <li><strong>Exam score:</strong> 42 correct answers out of 50 questions is <strong>84%</strong>.</li>
              <li><strong>Price rise:</strong> rent going from $1,200 to $1,320 is (120 ÷ 1,200) × 100 = a <strong>10% increase</strong>.</li>
              <li><strong>Tip:</strong> 18% on a $64 restaurant bill is 0.18 × 64 = <strong>$11.52</strong>, for a total of $75.52.</li>
            </ul>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              Two related ideas are worth keeping straight. <strong>Percentage points</strong> describe the
              arithmetic gap between two percentages: a rate moving from 4% to 5% rose by 1 percentage
              point, which is a 25% relative increase. And when percentages stack — say a 20% discount
              followed by 10% sales tax — apply them one after another to the running total, not added
              together: $100 becomes $80 after the discount, then $88 after tax, not $90.
            </p>
          </div>
          <FAQSection faqs={meta.faqs} />
          <div className="pt-4 border-t border-border">
            <h2 className="text-xl font-bold text-text">Related Calculators</h2>
            <ul className="list-disc pl-5 mt-2 text-sm text-muted space-y-1">
              <li><Link href="/discount-calculator" className="text-brand underline">Discount &amp; Sales Tax Calculator</Link></li>
              <li><Link href="/tip-calculator" className="text-brand underline">Tip Calculator</Link></li>
              <li><Link href="/compound-interest-calculator" className="text-brand underline">Compound Interest Calculator</Link></li>
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}
