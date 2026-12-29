import type { Metadata } from 'next';
import Link from 'next/link';
import { generateToolSchema } from '@/lib/schema';
import BmiCalculator from '@/tools/bmi-calculator/BmiCalculator';
import { meta } from '@/tools/bmi-calculator/meta';
import { absoluteUrl } from '@/lib/site';
import FAQSection from '@/components/ui/FAQSection';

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

export default function BmiCalculatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateToolSchema(meta)) }}
      />

      <div className="mb-8">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-brand">
          Free health tool
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
          BMI Calculator
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
          {meta.description}
        </p>
      </div>

        <BmiCalculator />

        <section className="prose-section mt-12">
          <h2>How to Use the BMI Calculator</h2>
          <p>
            Body Mass Index (BMI) is the quick screening number doctors, insurers, and fitness apps use
            to place weight into a category for a given height. This free BMI calculator works in both
            metric and imperial units and shows your category plus the healthy weight range for your
            height, instantly and privately in your browser.
          </p>
          <ol className="list-decimal pl-5 space-y-1">
            <li>Choose <strong>metric</strong> (cm and kg) or <strong>imperial</strong> (feet/inches and pounds).</li>
            <li>Enter your <strong>height</strong> and current <strong>weight</strong>.</li>
            <li>See your BMI, the weight category it falls into, and the weight range that would put you in the healthy band.</li>
          </ol>

          <h2>The BMI Formula</h2>
          <p>
            In metric units the formula is simple: <strong>BMI = weight in kilograms ÷ (height in metres)²</strong>.
            In imperial units the same idea needs a conversion factor:
            <strong> BMI = 703 × weight in pounds ÷ (height in inches)²</strong>. Both give the same number for
            the same person, give or take rounding.
          </p>
          <p>
            For adults, the standard categories are: below 18.5 is underweight, 18.5–24.9 is the healthy
            range, 25–29.9 is overweight, and 30 or above is obese. These bands are a screening tool,
            not a diagnosis — they were designed for population-level statistics and do not measure
            body fat directly.
          </p>

          <h2>Worked Example</h2>
          <p>
            Take someone who is <strong>175 cm</strong> tall and weighs <strong>70 kg</strong>. Height in metres is 1.75,
            and 1.75² = 3.0625. So BMI = 70 ÷ 3.0625 ≈ <strong>22.9</strong>, comfortably inside the healthy
            18.5–24.9 band. Working backwards, the healthy weight range at 175 cm runs from about
            56.7 kg (BMI 18.5) to about 76.3 kg (BMI 24.9). In imperial units the same person is about
            5 ft 9 in and 154 lb, and 703 × 154 ÷ 69² ≈ 22.7 — the small difference is just rounding
            of the converted height and weight.
          </p>

          <h2>What BMI Does and Does Not Tell You</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Muscle vs fat:</strong> BMI cannot tell them apart. A strength athlete can register as &ldquo;overweight&rdquo; with very low body fat.</li>
            <li><strong>Fat distribution:</strong> where fat is stored matters for health risk, and BMI says nothing about waist size. Pair it with a waist measurement for a fuller picture.</li>
            <li><strong>Age and sex:</strong> healthy body composition changes with age, and the same BMI can mean different things for different people.</li>
            <li><strong>Children and teens:</strong> adult bands do not apply; paediatric BMI is interpreted as a percentile for age and sex.</li>
          </ul>
          <p>
            Used sensibly, BMI is still useful: it is free, instant, and consistent, which makes it good
            for tracking change over time and for a first conversation with a clinician. If your result
            sits outside the healthy band, treat it as a prompt to look closer — with body-fat
            percentage, waist circumference, blood pressure, and professional advice — rather than a
            verdict on its own.
          </p>

          <FAQSection faqs={meta.faqs} />

          <div className="pt-8 mt-12 border-t border-border">
            <h2>Related Tools</h2>
            <ul className="list-disc pl-5 mt-2 text-sm text-muted space-y-1">
              <li><Link href="/tdee-calculator" className="text-brand underline">TDEE Calculator</Link> — daily calorie needs</li>
              <li><Link href="/body-fat-percentage-calculator" className="text-brand underline">Body Fat Percentage Calculator</Link></li>
              <li><Link href="/ideal-body-weight-calculator" className="text-brand underline">Ideal Body Weight Calculator</Link></li>
            </ul>
          </div>
        </section>
      </>
    );
  }
