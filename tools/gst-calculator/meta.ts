import type { ToolMeta } from '@/types';

export const meta: ToolMeta = {
  slug: 'gst-calculator',
  name: 'GST Calculator',
  title: 'GST Calculator – Inclusive & Exclusive with CGST/SGST/IGST',
  description:
    'Free GST calculator for India. Calculate GST inclusive and exclusive amounts with accurate CGST, SGST and IGST breakup for the new 0%, 5%, 18% and 40% GST slabs.',
  category: 'calculator',
  icon: '🧾',
  color: 'emerald',
  keywords: [
    'gst calculator',
    'gst inclusive exclusive calculator',
    'cgst sgst igst calculator',
    'india gst calculator',
    'gst amount calculator',
    'calculate gst online',
    '18% gst calculator',
    'new gst rates 2025',
    'gst 2.0 calculator',
    '5% 18% 40% gst slab',
    'gst breakup calculator',
    'intra state gst',
    'inter state gst',
  ],
  canonical: '/gst-calculator',
  ogImage: '/og/gst-calculator.jpg',
  faqs: [
    {
      question: 'What is the difference between GST exclusive and inclusive amount?',
      answer: 'Exclusive means the price does not include GST — you add GST on top. Inclusive means the price already includes GST — we calculate the base value and GST amount from the final price.',
    },
    {
      question: 'When should I use Intra-state vs Inter-state GST?',
      answer: 'Use Intra-state (CGST + SGST) when buyer and seller are in the same state. Use Inter-state (IGST) when they are in different states or for imports/exports.',
    },
    {
      question: 'How is CGST and SGST calculated?',
      answer: 'For intra-state transactions, the total GST is split equally into CGST (Central GST) and SGST (State GST). For example, on 18% GST, CGST = 9% and SGST = 9%.',
    },
    {
      question: 'What are the current GST rates in India?',
      answer: 'Since 22 September 2025 (GST 2.0), India has a simplified structure: 0% on essentials, 5% merit rate for daily-use goods, 18% standard rate for most goods and services, and a special 40% rate for sin and luxury goods. The old 12% and 28% slabs were removed.',
    },
    {
      question: 'How do I calculate GST on Rs 10,000 at 18%?',
      answer: 'GST exclusive: Rs 10,000 + 18% = Rs 1,800 GST, total Rs 11,800. Intra-state it splits into CGST Rs 900 + SGST Rs 900; inter-state it is IGST Rs 1,800. If Rs 11,800 already includes GST, the base value is Rs 10,000.',
    },
    {
      question: 'Does this GST calculator work offline?',
      answer: 'Yes. Once you visit the page, the entire GST calculator works completely offline. All calculations happen in your browser.',
    },
  ],
  whatIs:
    'A GST Calculator helps you quickly find the Goods and Services Tax amount on any transaction in India. It supports both adding GST to a base price and extracting GST from an inclusive price, along with the correct CGST, SGST, or IGST breakup based on place of supply.',
};
