import type { Metadata } from 'next';
import Link from 'next/link';
import { generateToolSchema } from '@/lib/schema';
import AgeCalculator from '@/tools/age-calculator/AgeCalculator';
import { meta } from '@/tools/age-calculator/meta';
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

export default function AgeCalculatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateToolSchema(meta)) }}
      />

      <div className="mb-8">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-brand">
          Free calculator
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
          Age Calculator
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
          {meta.description}
        </p>
      </div>

      <AgeCalculator />

      <section className="prose-section mt-12">
          <h2>How to Use the Age Calculator</h2>
          <p>
            Finding your exact age sounds simple until you need it in years, months, and days — for a
            form, a school admission cutoff, an insurance quote, or a visa application. This free age
            calculator does the calendar maths for you in seconds, and everything runs privately in
            your browser.
          </p>
          <ol className="list-decimal pl-5 space-y-1">
            <li>Enter the <strong>date of birth</strong> using the date picker.</li>
            <li>Leave the <strong>&ldquo;calculate as of&rdquo;</strong> date as today, or change it to any past or future date you need the age on.</li>
            <li>Read the result instantly: exact age in years, months, and days, plus total days lived and the countdown to the next birthday.</li>
          </ol>

          <h2>How Age Is Calculated</h2>
          <p>
            Age is not just &ldquo;this year minus birth year.&rdquo; A correct calculation counts only
            <em>completed</em> years first: if this year&rsquo;s birthday has not happened yet, one year is
            subtracted. The remaining time since the last birthday is then expressed in whole months,
            and whatever is left over becomes days. That is why two people born in the same year can
            legitimately be different ages on the same day.
          </p>
          <p>
            Leap years are handled automatically. Because February has 29 days in a leap year, a simple
            &ldquo;365 days per year&rdquo; shortcut drifts by roughly one day every four years. This calculator
            counts real calendar days between the two dates, so total-days figures stay exact even
            across many leap years. If you were born on 29 February, your birthday in a non-leap year
            is treated as 1 March for age purposes in most legal contexts, and the countdown here
            follows the calendar accordingly.
          </p>

          <h2>Worked Example</h2>
          <p>
            Suppose someone was born on <strong>15 March 1990</strong> and you want their age on
            <strong> 29 December 2026</strong>. Their most recent birthday was 15 March 2026, so they have
            completed 36 years. From 15 March to 15 December is 9 whole months, and from 15 December to
            29 December is 14 days. The exact age is therefore <strong>36 years, 9 months, and 14 days</strong> —
            a total of 13,438 days lived, with the next (37th) birthday on 15 March 2027.
          </p>

          <h2>Common Uses</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>School and college admissions</strong> — checking whether a child meets an age cutoff on a specific date.</li>
            <li><strong>Government and visa forms</strong> — exact age in years, months, and days is often required instead of a rounded age.</li>
            <li><strong>Insurance and pensions</strong> — premiums and eligibility frequently depend on age on the policy start date, not today.</li>
            <li><strong>Sports categories</strong> — youth leagues group players by age on a fixed reference date.</li>
            <li><strong>Milestones</strong> — finding the date you turn 10,000 days old, or how many days remain until a landmark birthday.</li>
          </ul>
          <p>
            A quick tip: when a form asks for age &ldquo;as of&rdquo; a deadline, set the second date to that
            deadline rather than today. Age on the submission date and age on the cutoff date can
            differ by a full year if a birthday falls in between.
          </p>

          <FAQSection faqs={meta.faqs} />

          <h2>Related Tools</h2>
          <ul className="list-disc pl-5">
            <li><Link href="/date-difference-calculator">Date Difference Calculator</Link> — days between any two dates</li>
            <li><Link href="/bmi-calculator">BMI Calculator</Link> — body mass index and healthy weight range</li>
            <li><Link href="/pregnancy-due-date-calculator">Pregnancy Due Date Calculator</Link> — estimate a due date</li>
          </ul>
        </section>
    </>
  );
}
