import Link from 'next/link';
import HomeHero from '@/components/homepage/HomeHero';
import StatsBar from '@/components/homepage/StatsBar';
import ToolGrid from '@/components/homepage/ToolGrid';
import { generateWebPageSchema } from '@/lib/schema';
import { SITE_NAME, SITE_DESCRIPTION, absoluteUrl } from '@/lib/site';

export default function Home() {
  const webPageSchema = generateWebPageSchema({
    title: `${SITE_NAME} – Free Online Tools`,
    description: SITE_DESCRIPTION,
    url: '/',
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />

      <div className="min-h-screen bg-background text-text">
        <main>
          <StatsBar />
          <HomeHero />
          <ToolGrid />
          <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
            <h2 className="font-display text-2xl font-bold tracking-tight text-text">
              Popular Unit Conversions
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Quick answers for the conversions people search for most — each with a formula and
              conversion table.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {([
                ['/kg-to-lbs', 'Kg to Lbs'],
                ['/lbs-to-kg', 'Lbs to Kg'],
                ['/cm-to-inches', 'Cm to Inches'],
                ['/celsius-to-fahrenheit', 'Celsius to Fahrenheit'],
                ['/km-to-miles', 'Km to Miles'],
                ['/liters-to-gallons', 'Liters to Gallons'],
                ['/meters-to-feet', 'Meters to Feet'],
                ['/grams-to-ounces', 'Grams to Ounces'],
                ['/unit-converter', 'All Unit Conversions'],
              ] as [string, string][]).map(([href, label]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-block rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-text transition hover:border-brand hover:text-brand"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </>
  );
}
