/**
 * Programmatic unit-converter pages.
 *
 * One engine, many SEO pages: each entry becomes a static page at
 * /<slug> (e.g. /kg-to-lbs) rendered by app/(tools)/[converter]/page.tsx.
 *
 * Conversion model: result = a * value + b.
 * Most conversions are a pure factor (b = 0); temperature scales need
 * the offset b because their zero points differ.
 */

export interface ConverterDef {
  slug: string;
  /** e.g. "Kilograms" */
  fromName: string;
  /** e.g. "kg" */
  fromSymbol: string;
  toName: string;
  toSymbol: string;
  category: string;
  a: number;
  b: number;
  /** Slug of the reverse-direction page, if one exists. */
  reverseSlug?: string;
  /** Extra accuracy/context note shown on the page and in FAQs. */
  note?: string;
  /** Values used in the quick-reference table. */
  tableValues?: number[];
}

const TEMP_TABLE = [-40, -20, 0, 10, 20, 25, 30, 37, 40, 50, 100, 150, 200];
const STANDARD_TABLE = [1, 2, 3, 5, 10, 20, 25, 50, 75, 100, 500, 1000];

function def(
  slug: string,
  fromName: string,
  fromSymbol: string,
  toName: string,
  toSymbol: string,
  category: string,
  a: number,
  extra: Partial<ConverterDef> = {},
): ConverterDef {
  return { slug, fromName, fromSymbol, toName, toSymbol, category, a, b: 0, ...extra };
}

export const CONVERTERS: ConverterDef[] = [
  // Weight
  def('kg-to-lbs', 'Kilograms', 'kg', 'Pounds', 'lb', 'Weight', 2.20462, { reverseSlug: 'lbs-to-kg' }),
  def('lbs-to-kg', 'Pounds', 'lb', 'Kilograms', 'kg', 'Weight', 0.453592, { reverseSlug: 'kg-to-lbs' }),
  def('grams-to-ounces', 'Grams', 'g', 'Ounces', 'oz', 'Weight', 0.035274, { reverseSlug: 'ounces-to-grams' }),
  def('ounces-to-grams', 'Ounces', 'oz', 'Grams', 'g', 'Weight', 28.3495, { reverseSlug: 'grams-to-ounces' }),
  def('stone-to-kg', 'Stone', 'st', 'Kilograms', 'kg', 'Weight', 6.35029, {
    reverseSlug: 'kg-to-stone',
    note: 'Stone is still used for body weight in the UK and Ireland; 1 stone is exactly 14 pounds.',
  }),
  def('kg-to-stone', 'Kilograms', 'kg', 'Stone', 'st', 'Weight', 0.157473, { reverseSlug: 'stone-to-kg' }),
  def('kg-to-grams', 'Kilograms', 'kg', 'Grams', 'g', 'Weight', 1000, { reverseSlug: 'grams-to-kg' }),
  def('grams-to-kg', 'Grams', 'g', 'Kilograms', 'kg', 'Weight', 0.001, { reverseSlug: 'kg-to-grams' }),
  def('tonnes-to-kg', 'Tonnes', 't', 'Kilograms', 'kg', 'Weight', 1000, {
    reverseSlug: 'kg-to-tonnes',
    note: 'A metric tonne (1,000 kg) is slightly heavier than a US short ton (907 kg).',
  }),
  def('kg-to-tonnes', 'Kilograms', 'kg', 'Tonnes', 't', 'Weight', 0.001, { reverseSlug: 'tonnes-to-kg' }),

  // Length
  def('cm-to-inches', 'Centimeters', 'cm', 'Inches', 'in', 'Length', 0.393701, { reverseSlug: 'inches-to-cm' }),
  def('inches-to-cm', 'Inches', 'in', 'Centimeters', 'cm', 'Length', 2.54, {
    reverseSlug: 'cm-to-inches',
    note: 'The inch is defined as exactly 2.54 cm, so this conversion is exact.',
  }),
  def('feet-to-cm', 'Feet', 'ft', 'Centimeters', 'cm', 'Length', 30.48, { reverseSlug: 'cm-to-feet' }),
  def('cm-to-feet', 'Centimeters', 'cm', 'Feet', 'ft', 'Length', 0.0328084, { reverseSlug: 'feet-to-cm' }),
  def('meters-to-feet', 'Meters', 'm', 'Feet', 'ft', 'Length', 3.28084, { reverseSlug: 'feet-to-meters' }),
  def('feet-to-meters', 'Feet', 'ft', 'Meters', 'm', 'Length', 0.3048, { reverseSlug: 'meters-to-feet' }),
  def('km-to-miles', 'Kilometers', 'km', 'Miles', 'mi', 'Length', 0.621371, { reverseSlug: 'miles-to-km' }),
  def('miles-to-km', 'Miles', 'mi', 'Kilometers', 'km', 'Length', 1.60934, { reverseSlug: 'km-to-miles' }),
  def('mm-to-inches', 'Millimeters', 'mm', 'Inches', 'in', 'Length', 0.0393701, { reverseSlug: 'inches-to-mm' }),
  def('inches-to-mm', 'Inches', 'in', 'Millimeters', 'mm', 'Length', 25.4, { reverseSlug: 'mm-to-inches' }),
  def('yards-to-meters', 'Yards', 'yd', 'Meters', 'm', 'Length', 0.9144, { reverseSlug: 'meters-to-yards' }),
  def('meters-to-yards', 'Meters', 'm', 'Yards', 'yd', 'Length', 1.09361, { reverseSlug: 'yards-to-meters' }),
  def('inches-to-feet', 'Inches', 'in', 'Feet', 'ft', 'Length', 1 / 12, { reverseSlug: 'feet-to-inches' }),
  def('feet-to-inches', 'Feet', 'ft', 'Inches', 'in', 'Length', 12, { reverseSlug: 'inches-to-feet' }),
  def('cm-to-mm', 'Centimeters', 'cm', 'Millimeters', 'mm', 'Length', 10, { reverseSlug: 'mm-to-cm' }),
  def('mm-to-cm', 'Millimeters', 'mm', 'Centimeters', 'cm', 'Length', 0.1, { reverseSlug: 'cm-to-mm' }),
  def('meters-to-cm', 'Meters', 'm', 'Centimeters', 'cm', 'Length', 100, { reverseSlug: 'cm-to-meters' }),
  def('cm-to-meters', 'Centimeters', 'cm', 'Meters', 'm', 'Length', 0.01, { reverseSlug: 'meters-to-cm' }),

  // Temperature (affine: offset b matters)
  def('celsius-to-fahrenheit', 'Celsius', '°C', 'Fahrenheit', '°F', 'Temperature', 9 / 5, {
    b: 32,
    reverseSlug: 'fahrenheit-to-celsius',
    tableValues: TEMP_TABLE,
    note: 'Temperature scales have different zero points, so this conversion needs an offset as well as a factor: °F = (°C × 9/5) + 32.',
  }),
  def('fahrenheit-to-celsius', 'Fahrenheit', '°F', 'Celsius', '°C', 'Temperature', 5 / 9, {
    b: -160 / 9,
    reverseSlug: 'celsius-to-fahrenheit',
    tableValues: [-40, 0, 32, 50, 68, 77, 86, 98.6, 104, 122, 212, 302, 392],
    note: 'Temperature scales have different zero points, so this conversion needs an offset as well as a factor: °C = (°F − 32) × 5/9.',
  }),
  def('celsius-to-kelvin', 'Celsius', '°C', 'Kelvin', 'K', 'Temperature', 1, {
    b: 273.15,
    reverseSlug: 'kelvin-to-celsius',
    tableValues: TEMP_TABLE,
    note: 'Kelvin starts at absolute zero (−273.15 °C), so K = °C + 273.15.',
  }),
  def('kelvin-to-celsius', 'Kelvin', 'K', 'Celsius', '°C', 'Temperature', 1, {
    b: -273.15,
    reverseSlug: 'celsius-to-kelvin',
    tableValues: [0, 100, 200, 233.15, 253.15, 273.15, 283.15, 293.15, 298.15, 303.15, 310.15, 373.15],
  }),
  def('fahrenheit-to-kelvin', 'Fahrenheit', '°F', 'Kelvin', 'K', 'Temperature', 5 / 9, {
    b: 459.67 * (5 / 9),
    reverseSlug: 'kelvin-to-fahrenheit',
    tableValues: [-40, 0, 32, 50, 68, 77, 86, 98.6, 104, 122, 212, 302],
  }),
  def('kelvin-to-fahrenheit', 'Kelvin', 'K', 'Fahrenheit', '°F', 'Temperature', 9 / 5, {
    b: -459.67,
    reverseSlug: 'fahrenheit-to-kelvin',
    tableValues: [0, 100, 200, 233.15, 253.15, 273.15, 283.15, 293.15, 298.15, 303.15, 310.15, 373.15],
  }),

  // Volume & cooking
  def('liters-to-gallons', 'Liters', 'L', 'US Gallons', 'gal', 'Volume', 0.264172, {
    reverseSlug: 'gallons-to-liters',
    note: 'This uses the US gallon (3.78541 L). An imperial (UK) gallon is larger, at 4.54609 L.',
  }),
  def('gallons-to-liters', 'US Gallons', 'gal', 'Liters', 'L', 'Volume', 3.78541, {
    reverseSlug: 'liters-to-gallons',
    note: 'This uses the US gallon (3.78541 L). An imperial (UK) gallon is larger, at 4.54609 L.',
  }),
  def('ml-to-fl-oz', 'Milliliters', 'ml', 'Fluid Ounces', 'fl oz', 'Volume', 0.033814, { reverseSlug: 'fl-oz-to-ml' }),
  def('fl-oz-to-ml', 'Fluid Ounces', 'fl oz', 'Milliliters', 'ml', 'Volume', 29.5735, { reverseSlug: 'ml-to-fl-oz' }),
  def('cups-to-ml', 'Cups', 'cups', 'Milliliters', 'ml', 'Cooking', 236.588, {
    reverseSlug: 'ml-to-cups',
    note: 'This uses the US cup (236.588 ml). A metric cup is 250 ml and an imperial cup is 284 ml.',
    tableValues: [0.25, 0.333, 0.5, 0.667, 0.75, 1, 1.5, 2, 3, 4],
  }),
  def('ml-to-cups', 'Milliliters', 'ml', 'Cups', 'cups', 'Cooking', 1 / 236.588, {
    reverseSlug: 'cups-to-ml',
    note: 'This uses the US cup (236.588 ml). A metric cup is 250 ml and an imperial cup is 284 ml.',
    tableValues: [30, 60, 80, 100, 120, 180, 240, 250, 355, 473, 500, 1000],
  }),
  def('tablespoons-to-ml', 'Tablespoons', 'tbsp', 'Milliliters', 'ml', 'Cooking', 14.7868, {
    note: 'This uses the US tablespoon (14.7868 ml). An Australian tablespoon is 20 ml.',
    tableValues: [0.5, 1, 2, 3, 4, 5, 6, 8, 10, 16],
  }),
  def('teaspoons-to-ml', 'Teaspoons', 'tsp', 'Milliliters', 'ml', 'Cooking', 4.92892, {
    tableValues: [0.25, 0.5, 1, 1.5, 2, 3, 4, 5, 6, 10],
  }),

  // Area
  def('acres-to-hectares', 'Acres', 'ac', 'Hectares', 'ha', 'Area', 0.404686, { reverseSlug: 'hectares-to-acres' }),
  def('hectares-to-acres', 'Hectares', 'ha', 'Acres', 'ac', 'Area', 2.47105, { reverseSlug: 'acres-to-hectares' }),
  def('square-feet-to-square-meters', 'Square Feet', 'sq ft', 'Square Meters', 'm²', 'Area', 0.092903, {
    reverseSlug: 'square-meters-to-square-feet',
  }),
  def('square-meters-to-square-feet', 'Square Meters', 'm²', 'Square Feet', 'sq ft', 'Area', 10.7639, {
    reverseSlug: 'square-feet-to-square-meters',
  }),

  // Speed
  def('kmh-to-mph', 'Kilometers per Hour', 'km/h', 'Miles per Hour', 'mph', 'Speed', 0.621371, { reverseSlug: 'mph-to-kmh' }),
  def('mph-to-kmh', 'Miles per Hour', 'mph', 'Kilometers per Hour', 'km/h', 'Speed', 1.60934, { reverseSlug: 'kmh-to-mph' }),

  // Data (decimal / SI: 1 GB = 1000 MB)
  def('mb-to-gb', 'Megabytes', 'MB', 'Gigabytes', 'GB', 'Data', 0.001, {
    reverseSlug: 'gb-to-mb',
    note: 'This uses the decimal convention (1 GB = 1,000 MB) that storage makers and internet providers use. Some operating systems report binary gibibytes (1 GiB = 1,024 MiB) instead.',
  }),
  def('gb-to-mb', 'Gigabytes', 'GB', 'Megabytes', 'MB', 'Data', 1000, {
    reverseSlug: 'mb-to-gb',
    note: 'This uses the decimal convention (1 GB = 1,000 MB) that storage makers and internet providers use. Some operating systems report binary gibibytes (1 GiB = 1,024 MiB) instead.',
  }),

  // Time
  def('minutes-to-hours', 'Minutes', 'min', 'Hours', 'h', 'Time', 1 / 60, { reverseSlug: 'hours-to-minutes' }),
  def('hours-to-minutes', 'Hours', 'h', 'Minutes', 'min', 'Time', 60, { reverseSlug: 'minutes-to-hours' }),
  def('hours-to-days', 'Hours', 'h', 'Days', 'days', 'Time', 1 / 24, { reverseSlug: 'days-to-hours' }),
  def('days-to-hours', 'Days', 'days', 'Hours', 'h', 'Time', 24, { reverseSlug: 'hours-to-days' }),
  def('weeks-to-days', 'Weeks', 'weeks', 'Days', 'days', 'Time', 7, { reverseSlug: 'days-to-weeks' }),
  def('days-to-weeks', 'Days', 'days', 'Weeks', 'weeks', 'Time', 1 / 7, { reverseSlug: 'weeks-to-days' }),

  // Pressure & power
  def('psi-to-bar', 'PSI', 'psi', 'Bar', 'bar', 'Pressure', 0.0689476, { reverseSlug: 'bar-to-psi' }),
  def('bar-to-psi', 'Bar', 'bar', 'PSI', 'psi', 'Pressure', 14.5038, { reverseSlug: 'psi-to-bar' }),
  def('watts-to-hp', 'Watts', 'W', 'Horsepower', 'hp', 'Power', 0.00134102, {
    reverseSlug: 'hp-to-watts',
    note: 'This uses mechanical horsepower (1 hp = 745.7 W), common for engines in the US.',
  }),
  def('hp-to-watts', 'Horsepower', 'hp', 'Watts', 'W', 'Power', 745.7, {
    reverseSlug: 'watts-to-hp',
    note: 'This uses mechanical horsepower (1 hp = 745.7 W), common for engines in the US.',
  }),
];

export function getConverter(slug: string): ConverterDef | undefined {
  return CONVERTERS.find((c) => c.slug === slug);
}

export function convert(c: ConverterDef, value: number): number {
  return c.a * value + c.b;
}

/** Trim floating noise: up to 6 significant decimals, no trailing zeros. */
export function formatNumber(n: number): string {
  if (!Number.isFinite(n)) return '—';
  if (n === 0) return '0';
  const abs = Math.abs(n);
  let rounded: number;
  if (abs >= 1000) rounded = Math.round(n * 100) / 100;
  else if (abs >= 1) rounded = Math.round(n * 10000) / 10000;
  else rounded = Math.round(n * 1000000) / 1000000;
  return rounded.toLocaleString('en-US', { maximumFractionDigits: 6 });
}

export function tableFor(c: ConverterDef): { input: number; output: number }[] {
  const values = c.tableValues ?? STANDARD_TABLE;
  return values.map((input) => ({ input, output: convert(c, input) }));
}

export function relatedConverters(c: ConverterDef, count = 4): ConverterDef[] {
  const sameCategory = CONVERTERS.filter(
    (o) => o.category === c.category && o.slug !== c.slug && o.slug !== c.reverseSlug,
  );
  const others = CONVERTERS.filter(
    (o) => o.category !== c.category && o.slug !== c.slug && o.slug !== c.reverseSlug,
  );
  return [...sameCategory, ...others].slice(0, count);
}

export function converterTitle(c: ConverterDef): string {
  return `${c.fromName} to ${c.toName} Converter`;
}

export function converterDescription(c: ConverterDef): string {
  const one = formatNumber(convert(c, 1));
  return `Convert ${c.fromName.toLowerCase()} to ${c.toName.toLowerCase()} instantly. 1 ${c.fromSymbol} = ${one} ${c.toSymbol}. Free ${c.fromSymbol} to ${c.toSymbol} converter with formula and conversion table.`;
}

export function converterFaqs(c: ConverterDef): { question: string; answer: string }[] {
  const one = formatNumber(convert(c, 1));
  const ten = formatNumber(convert(c, 10));
  const hundred = formatNumber(convert(c, 100));
  const faqs = [
    {
      question: `How many ${c.toName.toLowerCase()} are in 1 ${c.fromSymbol}?`,
      answer: `1 ${c.fromSymbol} equals ${one} ${c.toSymbol}. For quick reference, 10 ${c.fromSymbol} = ${ten} ${c.toSymbol} and 100 ${c.fromSymbol} = ${hundred} ${c.toSymbol}.`,
    },
    {
      question: `How do I convert ${c.fromSymbol} to ${c.toSymbol}?`,
      answer:
        c.b === 0
          ? `Multiply the value in ${c.fromName.toLowerCase()} by ${formatNumber(c.a)}. For example, 10 ${c.fromSymbol} × ${formatNumber(c.a)} = ${ten} ${c.toSymbol}. The converter above does this instantly for any value.`
          : `Use the formula ${c.toSymbol} = (${c.fromSymbol} × ${formatNumber(c.a)}) ${c.b >= 0 ? '+' : '−'} ${formatNumber(Math.abs(c.b))}. For example, 10 ${c.fromSymbol} = ${ten} ${c.toSymbol}. The converter above applies the full formula for any value.`,
    },
    {
      question: `Is this ${c.fromSymbol} to ${c.toSymbol} converter free?`,
      answer: `Yes. It is completely free, needs no sign-up, and runs entirely in your browser — your numbers are never sent to a server.`,
    },
  ];
  if (c.note) {
    faqs.push({
      question: `What should I know about ${c.fromName.toLowerCase()} to ${c.toName.toLowerCase()} conversions?`,
      answer: c.note,
    });
  }
  if (c.reverseSlug) {
    const reverse = getConverter(c.reverseSlug);
    if (reverse) {
      faqs.push({
        question: `How do I convert ${c.toSymbol} back to ${c.fromSymbol}?`,
        answer: `Use the reverse converter: 1 ${c.toSymbol} = ${formatNumber(convert(reverse, 1))} ${c.fromSymbol}. You can open the ${reverse.fromName} to ${reverse.toName} converter from the swap link above.`,
      });
    }
  }
  return faqs;
}
