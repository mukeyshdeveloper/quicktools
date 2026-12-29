import type { ToolMeta } from '@/types';

export const meta: ToolMeta = {
  slug: 'age-calculator',
  name: 'Age Calculator',
  title: 'Age Calculator – Find Exact Age in Years, Months & Days',
  description:
    'Free age calculator to find your exact age in years, months, and days. Calculate age as of any date. 100% private and instant.',
  category: 'calculator',
  icon: '📅',
  color: 'green',
  keywords: [
    'age calculator',
    'exact age calculator',
    'how old am i',
    'age in years months days',
    'birthday calculator',
    'date of birth calculator',
  ],
  canonical: '/age-calculator',
  ogImage: '/og/age-calculator.jpg',
  whatIs:
    'An age calculator computes the exact time elapsed between a date of birth and another date, expressed in years, months, and days.',
  faqs: [
    {
      question: "How accurate is this age calculator?",
      answer:
        "It counts exact calendar years, months, and days between the date of birth and the date you choose, including leap years. That makes it accurate for forms, admissions, and eligibility checks.",
    },
    {
      question: "Can I calculate age on a past or future date?",
      answer:
        "Yes. Change the 'calculate as of' date to any date \u2014 a school cutoff, a policy start date, or a future birthday \u2014 and the age shown is the age on that exact day.",
    },
    {
      question: "How is age in years, months, and days worked out?",
      answer:
        "Completed years are counted first, then whole months since the last birthday, then the remaining days. For example, someone born on 15 March 1990 was 36 years, 9 months, and 14 days old on 29 December 2026.",
    },
    {
      question: "Does it account for leap years?",
      answer:
        "Yes. The calculator counts real calendar days, so 29 February is included in leap years and total-days figures stay exact over long periods.",
    },
    {
      question: "What if I was born on 29 February?",
      answer:
        "In non-leap years there is no 29 February, so most legal systems treat 1 March as the birthday for age purposes. The countdown to your next birthday follows the calendar.",
    },
    {
      question: "How many days old am I?",
      answer:
        "The result includes your total days lived. As a reference, 10,000 days old falls about 27 years and 4 to 5 months after your birth date.",
    },
    {
      question: "Is my date of birth kept private?",
      answer:
        "Yes. All calculations run locally in your browser. Your birth date is never uploaded, stored, or shared.",
    },
  ],
};
