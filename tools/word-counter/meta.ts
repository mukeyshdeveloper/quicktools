import type { ToolMeta } from '@/types';

export const meta: ToolMeta = {
  slug: 'word-counter',
  name: 'Word Counter',
  title: 'Word Counter – Free Word, Character & Sentence Counter',
  description:
    'Free word counter. Count words, characters, sentences, paragraphs, and reading time instantly. Paste text or type directly.',
  category: 'text',
  icon: '✍️',
  color: 'blue',
  keywords: [
    'word counter',
    'character counter',
    'word count tool',
    'character count online',
    'reading time calculator',
  ],
  canonical: '/word-counter',
  ogImage: '/og/word-counter.jpg',
  faqs: [
    {
      question: "Does the word counter update in real time?",
      answer:
        "Yes. Words, characters, sentences, paragraphs, and reading time recalculate instantly as you type or paste, with no button to press.",
    },
    {
      question: "How are words counted?",
      answer:
        "A word is any run of characters separated by spaces or line breaks. Hyphenated words like 'well-written' count as one, and numbers count as words, matching standard word processors.",
    },
    {
      question: "What is the difference between characters with and without spaces?",
      answer:
        "With spaces counts every character including blanks, which is how most social platforms and meta descriptions measure length. Without spaces excludes blanks and is common for translation and some academic limits.",
    },
    {
      question: "How is reading time estimated?",
      answer:
        "It assumes about 200 words per minute, a typical adult reading speed for general English. A 1,000-word article therefore takes roughly 5 minutes to read.",
    },
    {
      question: "How many words should an essay or blog post be?",
      answer:
        "School essays are commonly 500 to 2,000 words, short blog posts 300 to 600, and in-depth guides often 1,500 or more. Always check the specific limit you were given.",
    },
    {
      question: "Is my text uploaded anywhere?",
      answer:
        "No. Counting happens entirely in your browser, so essays, drafts, and confidential documents never leave your device.",
    },
    {
      question: "Why do paragraph counts look wrong after pasting from a PDF?",
      answer:
        "PDFs often insert stray line breaks that split or merge paragraphs. Word and character totals remain reliable; paste from the original document if paragraph structure matters.",
    },
  ],
};
