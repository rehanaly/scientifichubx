import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Science Articles & Blogs',
  description: 'Expert-written science content covering bioinformatics, AI in healthcare, genomics, drug discovery, Python for biology, and more.',
};

export default function BlogsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
