import type { ToolMeta } from '@/types';

export const meta: ToolMeta = {
  slug: 'unit-converter',
  name: 'Unit Converter',
  title: 'Unit Converter – Convert Length, Weight, Temperature & More',
  description:
    'Free unit converter for length, weight, temperature, volume, speed, time, data, pressure, energy and more. Fast and accurate conversions.',
  category: 'calculator',
  icon: '📐',
  color: 'green',
  keywords: [
    'unit converter',
    'measurement converter',
    'length converter',
    'weight converter',
    'temperature converter',
    'speed converter online',
  ],
  canonical: '/unit-converter',
  ogImage: '/og/unit-converter.jpg',
  faqs: [
    {
      question: "Which units can I convert?",
      answer:
        "Twelve categories: length, weight, temperature, volume, speed, time, pressure, energy, power, data, angle, and fuel economy, covering both metric and imperial units.",
    },
    {
      question: "How accurate are the conversions?",
      answer:
        "Standard exact factors are used, such as 1 inch = 2.54 cm and 1 mile = 1.609344 km. A few units, like months, use common reference values because calendar months vary in length.",
    },
    {
      question: "How do I convert Celsius to Fahrenheit?",
      answer:
        "Multiply by 9/5 and add 32. For example, 200 degrees Celsius is (200 x 9/5) + 32 = 392 degrees Fahrenheit. Temperature needs the offset because the scales start at different zero points.",
    },
    {
      question: "How many miles is 5 kilometres?",
      answer:
        "About 3.11 miles. Multiply kilometres by 0.621 to get miles, or divide miles by 0.621 to get kilometres.",
    },
    {
      question: "How do I convert pounds to kilograms?",
      answer:
        "Multiply pounds by 0.4536. For example, 176 lb is about 79.8 kg. To go the other way, multiply kilograms by 2.205.",
    },
    {
      question: "Why does my 500 GB drive show as about 465 GB?",
      answer:
        "Drive makers use decimal gigabytes (1 GB = 1,000 MB) while some operating systems report gibibytes (1 GiB = 1,024 MiB). The storage is the same; only the unit definition differs.",
    },
    {
      question: "Is the converter free and private?",
      answer:
        "Yes. It is completely free, needs no sign-up, and all conversions run in your browser without sending data anywhere.",
    },
  ],
};
