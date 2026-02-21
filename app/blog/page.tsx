import type { Metadata } from 'next';
import { BlogCard } from '@/components/cards';
import { blogPosts } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Insights on digital growth, branding, and software innovation from TechNova experts.'
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-secondary">Insights & Resources</h1>
      <p className="mt-4 max-w-2xl text-slate-600">Actionable ideas for leaders building modern, resilient, and high-performing digital businesses.</p>
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{blogPosts.map((post) => <BlogCard key={post.title} {...post} />)}</div>
    </div>
  );
}
