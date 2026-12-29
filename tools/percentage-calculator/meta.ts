import type { ToolMeta } from '@/types';

export const meta: ToolMeta = {
  slug: 'percentage-calculator',
  name: 'Percentage Calculator',
  title: 'Percentage Calculator – % of, Increase & Decrease',
  description:
    'Free percentage calculator. Calculate what X% of Y is, percentage increase or decrease, and what percent one number is of another — instantly.',
  category: 'calculator',
  icon: '💯',
  color: 'teal',
  keywords: [
    'percentage calculator',
    'percent calculator',
    'calculate percentage',
    'percentage increase calculator',
    'percentage decrease',
    'what percent is x of y',
  ],
  canonical: '/percentage-calculator',
  ogImage: '/og/percentage-calculator.jpg',
  faqs: [
    {
      question: "How do I calculate a percentage increase?",
      answer:
        "Subtract the original value from the new value, divide by the original value, and multiply by 100. Going from 80 to 100 is (20 / 80) x 100 = a 25% increase.",
    },
    {
      question: "What is X% of Y?",
      answer:
        "Multiply Y by X divided by 100. For example, 15% of 240 is 0.15 x 240 = 36. This is the formula behind discounts, tips, and tax amounts.",
    },
    {
      question: "How do I work out what percent one number is of another?",
      answer:
        "Divide the part by the whole and multiply by 100. Scoring 42 out of 50 is (42 / 50) x 100 = 84%.",
    },
    {
      question: "Why doesn't a 50% increase then a 50% decrease return to the start?",
      answer:
        "Because each percentage is taken of a different base. 100 increased by 50% is 150, and 50% off 150 is 75. Percentage changes do not cancel out symmetrically.",
    },
    {
      question: "What is the difference between percent and percentage points?",
      answer:
        "Percentage points are the arithmetic gap between two percentages. A rate moving from 4% to 5% rose by 1 percentage point, which is a 25% relative increase.",
    },
    {
      question: "How do I calculate a percentage decrease?",
      answer:
        "Use the same change formula: ((New - Old) / Old) x 100. A price dropping from $80 to $56 gives ((56 - 80) / 80) x 100 = -30%, a 30% decrease.",
    },
    {
      question: "How do stacked percentages work, like a discount plus tax?",
      answer:
        "Apply them one at a time to the running total, not added together. $100 with 20% off is $80, then 10% tax on $80 gives $88, not $90.",
    },
  ],
};
