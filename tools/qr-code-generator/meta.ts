import type { ToolMeta } from '@/types';

export const meta: ToolMeta = {
  slug: 'qr-code-generator',
  name: 'QR Code & Barcode Generator',
  title: 'QR Code & Barcode Generator – Free PNG + SVG | QuickUtils',
  description:
    'Free QR code and barcode generator. Create QR codes for URL, Wi-Fi, vCard, SMS, and barcodes in CODE128, EAN-13, UPC, CODE39, and more. Download PNG or SVG.',
  category: 'generator',
  icon: '📱',
  color: 'violet',
  keywords: [
    'qr code generator',
    'barcode generator',
    'code 128 barcode',
    'ean 13 generator',
    'upc barcode maker',
    'wifi qr code generator',
    'vcard qr code',
    'custom qr code',
    'qr code maker',
  ],
  canonical: '/qr-code-generator',
  ogImage: '/og/qr-code-generator.jpg',
  faqs: [
    {
      question: 'Which error correction level should I use for QR codes?',
      answer:
        'Medium is fine for most digital use. Use High for printed materials that might get damaged or dirty.',
    },
    {
      question: 'Can I make a Wi-Fi QR code for guests?',
      answer:
        'Yes. Select Wi-Fi, enter SSID, password, and encryption type. Guests can scan and connect instantly.',
    },
    {
      question: 'Which barcode formats are supported?',
      answer:
        'CODE128, CODE39, EAN-13, EAN-8, UPC-A, UPC-E, ITF-14, ITF, MSI, Pharmacode, and Codabar. Each format validates input so invalid values are blocked before download.',
    },
    {
      question: 'What is the difference between a QR code and a barcode?',
      answer:
        'QR codes are 2D and store more data (URLs, Wi-Fi, contacts). Linear barcodes are 1D and best for product IDs, SKUs, and retail scanning with standard barcode readers.',
    },
  ],
};
