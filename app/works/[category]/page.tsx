import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { workFilters } from '@/app/lib/labels';
import WorksList from '../works-list';

type PageProps = {
  params: Promise<{ category: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return workFilters.filter((filter) => filter.slug).map((filter) => ({ category: filter.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const filter = workFilters.find((entry) => entry.slug === category);
  return filter ? { title: `Works - ${filter.label}` } : {};
}

export default async function WorksCategoryPage({ params }: PageProps) {
  const { category } = await params;
  const filter = workFilters.find((entry) => entry.slug === category);
  if (!filter?.category) notFound();
  return <WorksList category={filter.category} />;
}
