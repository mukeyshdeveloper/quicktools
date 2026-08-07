import type { Metadata } from 'next';
import Link from 'next/link';
import { generateToolSchema } from '@/lib/schema';
import QrCodeGenerator from '@/tools/qr-code-generator/QrCodeGenerator';
import { meta } from '@/tools/qr-code-generator/meta';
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

export default function QrCodeGeneratorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateToolSchema(meta)) }}
      />

      <div className="mb-8">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-brand">
          Free QR &amp; barcode tool
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
          QR Code &amp; Barcode Generator
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
          {meta.description}
        </p>
      </div>

      <QrCodeGenerator />

      <section className="prose-section mt-12 max-w-3xl">
        <h2>How to Use the QR Code &amp; Barcode Generator</h2>
        <p>
          Use the mode switch at the top to choose <strong>QR Code</strong> or{' '}
          <strong>Barcode</strong>. Everything runs in your browser—no signup and no
          data sent to a server.
        </p>
        <h3>Create a QR code</h3>
        <ol>
          <li>Select a content type: URL, text, email, phone, SMS, Wi-Fi, or vCard.</li>
          <li>Fill in the fields for that type (for example SSID and password for Wi-Fi).</li>
          <li>Adjust size, quiet zone, error correction, and colors.</li>
          <li>Download PNG or SVG, or copy the PNG to your clipboard.</li>
        </ol>
        <h3>Create a barcode</h3>
        <ol>
          <li>Switch to Barcode mode and pick a format (CODE128, EAN-13, UPC-A, and more).</li>
          <li>Enter a value that matches the format rules shown under the input.</li>
          <li>
            Customize bar width, height, margin, colors, and optional human-readable text.
          </li>
          <li>Download a print-ready PNG or scalable SVG.</li>
        </ol>
        <p>
          High contrast (dark bars on a light background) and enough margin around the
          code improve scan reliability on phones and dedicated barcode scanners.
        </p>

        <FAQSection faqs={meta.faqs} />

        <div className="pt-8 border-t border-border mt-12">
          <h2>Related Tools</h2>
          <ul className="list-disc pl-5">
            <li>
              <Link href="/password-generator">Password Generator</Link>
            </li>
            <li>
              <Link href="/base64-encoder-decoder">Base64 Encoder</Link>
            </li>
            <li>
              <Link href="/favicon-generator">Favicon Generator</Link>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
