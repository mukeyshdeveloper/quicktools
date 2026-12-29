import type { ToolMeta } from '@/types';

export const meta: ToolMeta = {
  slug: 'bmi-calculator',
  name: 'BMI Calculator',
  title: 'BMI Calculator – Free Body Mass Index & Healthy Range',
  description:
    'Free BMI calculator. Check your Body Mass Index instantly, see weight category, and healthy weight range. Metric & imperial supported.',
  category: 'health',
  icon: '⚖️',
  color: 'pink',
  keywords: [
    'bmi calculator',
    'body mass index calculator',
    'bmi calculator for men and women',
    'healthy weight calculator',
    'bmi chart',
  ],
  canonical: '/bmi-calculator',
  ogImage: '/og/bmi-calculator.jpg',
  whatIs:
    'BMI (Body Mass Index) is a simple screening tool that estimates body fat based on height and weight.',
  faqs: [
    {
      question: "What is a healthy BMI range?",
      answer:
        "For most adults, 18.5 to 24.9 is considered the healthy range. Below 18.5 is underweight, 25 to 29.9 is overweight, and 30 or above is obese.",
    },
    {
      question: "How is BMI calculated?",
      answer:
        "BMI equals weight in kilograms divided by height in metres squared. In imperial units it is 703 times weight in pounds divided by height in inches squared. For example, 70 kg at 175 cm gives a BMI of about 22.9.",
    },
    {
      question: "Is BMI accurate for athletes?",
      answer:
        "Often not. BMI cannot distinguish muscle from fat, so muscular athletes can score as overweight despite low body fat. Body-fat percentage or waist measurement gives a better picture in that case.",
    },
    {
      question: "Does BMI apply to children and teenagers?",
      answer:
        "Not with adult bands. For under-18s, BMI is interpreted as a percentile for age and sex, which needs a paediatric chart rather than the adult categories.",
    },
    {
      question: "What are the limitations of BMI?",
      answer:
        "It ignores fat distribution, age, sex, and ethnicity, and it does not measure body fat directly. Treat it as a screening prompt, not a diagnosis, and pair it with waist size and clinical advice.",
    },
    {
      question: "What weight is healthy for my height?",
      answer:
        "The calculator shows the weight range that puts your height in the 18.5 to 24.9 band. At 175 cm, for instance, that is roughly 56.7 kg to 76.3 kg.",
    },
    {
      question: "Is my health data private?",
      answer:
        "Yes. Height and weight are processed only in your browser and are never sent to a server.",
    },
  ],
};
