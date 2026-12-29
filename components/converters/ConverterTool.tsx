'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeftRight } from 'lucide-react';
import { convert, formatNumber, type ConverterDef } from '@/lib/converters';

interface ConverterToolProps {
  converter: ConverterDef;
}

export default function ConverterTool({ converter }: ConverterToolProps) {
  const [raw, setRaw] = useState<string>('1');
  const value = raw.trim() === '' ? NaN : Number(raw);
  const valid = Number.isFinite(value);
  const result = valid ? convert(converter, value) : NaN;

  return (
    <div className="rounded-3xl border border-border bg-card p-5 sm:p-8">
      <div className="grid items-end gap-4 sm:grid-cols-[1fr_auto_1fr]">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-text">
            {converter.fromName} ({converter.fromSymbol})
          </span>
          <input
            type="number"
            inputMode="decimal"
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            aria-label={`Value in ${converter.fromName}`}
            className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-2xl font-bold text-text outline-none focus:border-brand"
          />
        </label>

        {converter.reverseSlug ? (
          <Link
            href={`/${converter.reverseSlug}`}
            aria-label={`Swap to ${converter.toName} to ${converter.fromName}`}
            className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-border text-brand transition hover:bg-brand hover:text-white"
          >
            <ArrowLeftRight className="h-5 w-5" />
          </Link>
        ) : (
          <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted">
            <ArrowLeftRight className="h-5 w-5" />
          </span>
        )}

        <div>
          <span className="mb-2 block text-sm font-semibold text-text">
            {converter.toName} ({converter.toSymbol})
          </span>
          <output
            aria-live="polite"
            className="block w-full rounded-2xl border border-brand/30 bg-brand/5 px-4 py-3 text-2xl font-bold text-text"
          >
            {valid ? formatNumber(result) : '—'}
          </output>
        </div>
      </div>

      <p className="mt-4 text-center text-sm text-muted">
        {valid
          ? `${formatNumber(value)} ${converter.fromSymbol} = ${formatNumber(result)} ${converter.toSymbol}`
          : `Enter a number to convert ${converter.fromSymbol} to ${converter.toSymbol}.`}
      </p>
    </div>
  );
}
