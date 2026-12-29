import type { Metadata } from 'next';
import Link from 'next/link';
import FAQSection from '@/components/ui/FAQSection';
import { generateToolSchema } from '@/lib/schema';
import UnitConverter from '@/tools/unit-converter/UnitConverter';
import { meta } from '@/tools/unit-converter/meta';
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

export default function UnitConverterPage() {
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
            Unit Converter
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
            {meta.description}
          </p>
        </div>

        <UnitConverter />

        <section className="prose-section mt-12">
          <h2>How to Use the Unit Converter</h2>
          <p>
            Whether you are following a recipe in grams, checking a running pace in miles, or sizing
            luggage for an airline limit in pounds, unit conversions are easy to get subtly wrong.
            This free converter covers twelve categories — length, weight, temperature, volume, speed,
            time, pressure, energy, power, data, angle, and fuel economy — with standard conversion
            factors, instantly and privately in your browser.
          </p>
          <ol className="list-decimal pl-5 space-y-1">
            <li>Pick a <strong>category</strong>, such as Length or Temperature.</li>
            <li>Enter your <strong>value</strong> and choose the unit you are converting <strong>from</strong>.</li>
            <li>Choose the unit to convert <strong>to</strong> — or use the swap button to reverse the direction.</li>
          </ol>

          <h2>Everyday Conversions, Worked Out</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>5 km run:</strong> 5 × 0.621 = about <strong>3.11 miles</strong> — handy when a race is advertised in kilometres but your watch is set to miles.</li>
            <li><strong>80 kg body weight:</strong> 80 × 2.205 = about <strong>176 lb</strong>.</li>
            <li><strong>Oven at 200 °C:</strong> (200 × 9/5) + 32 = <strong>392 °F</strong>, so set a Fahrenheit oven to 400 °F.</li>
            <li><strong>10 US gallons of fuel:</strong> 10 × 3.785 = about <strong>37.9 litres</strong>.</li>
            <li><strong>Height 175 cm:</strong> 175 ÷ 2.54 = 68.9 inches, i.e. about <strong>5 ft 9 in</strong>.</li>
          </ul>

          <h2>Why Temperature Is Different</h2>
          <p>
            Most conversions are a single multiplication: miles to kilometres, pounds to kilograms,
            litres to gallons. Temperature is the exception because the scales start at different
            zero points. Celsius to Fahrenheit needs both a scale factor and an offset —
            <strong> °F = (°C × 9/5) + 32</strong> — and Kelvin adds another offset, <strong>K = °C + 273.15</strong>.
            That is also why a <em>difference</em> of 10 °C is a difference of 18 °F, even though 10 °C itself
            equals 50 °F. This converter applies the full formulas, so both cases come out right.
          </p>
          <p>
            A few units deserve a note. Data sizes use the decimal convention most storage makers use
            (1 GB = 1,000 MB), which is why a &ldquo;500 GB&rdquo; drive shows up as about 465 GiB in some
            operating systems. Fuel economy flips depending on direction: miles per gallon and litres
            per 100 km move in opposite directions, so higher is better for one and lower is better
            for the other. And for time, months and years use common reference lengths, since calendar
            months are not all the same size.
          </p>

          <h2>Metric and Imperial at a Glance</h2>
          <p>
            Most of the world measures in metric — metres, kilograms, litres, Celsius — while the
            United States still uses imperial units for everyday life, and the UK mixes both (miles on
            road signs, kilograms in shops, stone for body weight). Aviation and shipping add their
            own standards, like nautical miles and knots. Whichever side you start from, the safest
            habit is to convert once, at the end, and keep the original figure alongside — rounding at
            every step is how small errors grow into wrong answers.
          </p>

          <FAQSection faqs={meta.faqs} />

          <h2>Popular Conversions</h2>
          <ul className="list-disc pl-5">
            <li><Link href="/kg-to-lbs">Kg to Lbs Converter</Link></li>
            <li><Link href="/lbs-to-kg">Lbs to Kg Converter</Link></li>
            <li><Link href="/cm-to-inches">Cm to Inches Converter</Link></li>
            <li><Link href="/inches-to-cm">Inches to Cm Converter</Link></li>
            <li><Link href="/celsius-to-fahrenheit">Celsius to Fahrenheit Converter</Link></li>
            <li><Link href="/fahrenheit-to-celsius">Fahrenheit to Celsius Converter</Link></li>
            <li><Link href="/km-to-miles">Km to Miles Converter</Link></li>
            <li><Link href="/miles-to-km">Miles to Km Converter</Link></li>
            <li><Link href="/liters-to-gallons">Liters to Gallons Converter</Link></li>
            <li><Link href="/meters-to-feet">Meters to Feet Converter</Link></li>
            <li><Link href="/grams-to-ounces">Grams to Ounces Converter</Link></li>
            <li><Link href="/kmh-to-mph">Kmh to Mph Converter</Link></li>
          </ul>

          <h2>Related Tools</h2>
          <ul className="list-disc pl-5">
            <li><Link href="/bmi-calculator">BMI Calculator</Link> — works in metric and imperial</li>
            <li><Link href="/percentage-calculator">Percentage Calculator</Link></li>
            <li><Link href="/age-calculator">Age Calculator</Link></li>
          </ul>
        </section>
      </>
    );
  }
