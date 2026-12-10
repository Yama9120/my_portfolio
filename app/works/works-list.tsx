import Link from 'next/link';
import WorkIndex from '@/app/components/work-index';
import { projects } from '@/app/lib/data/projects';
import { workFilters } from '@/app/lib/labels';

/** 作品一覧ページの中身。slug（game / web / other）を渡すとその種類だけに絞る。 */
export default function WorksList({ slug }: { slug?: string }) {
  const categories = workFilters.find((filter) => filter.slug === slug)?.categories;
  const items = categories ? projects.filter((project) => categories.includes(project.category)) : projects;
  // 注目作品を先に、その中ではゲームを先頭に並べる
  const rank = (project: (typeof projects)[number]) => (project.featured ? (project.category === 'game' ? 0 : 1) : 2);
  const sorted = [...items].sort((a, b) => rank(a) - rank(b));

  return (
    <main className="mx-auto max-w-[1240px] px-5 pt-24 md:px-8 md:pt-28">
      <h1 className="font-display text-3xl font-black md:text-4xl">Works</h1>

      <nav aria-label="作品の種類" className="mt-6 flex flex-wrap gap-2">
        {workFilters.map((filter) => {
          const active = filter.slug === slug;
          return (
            <Link
              key={filter.href}
              href={filter.href}
              aria-current={active ? 'page' : undefined}
              className={`rounded-md border-2 border-ink px-4 py-2 font-display text-sm font-bold transition-colors ${
                active ? 'bg-ink text-paper' : 'hover:bg-ink hover:text-paper'
              }`}
            >
              {filter.label}
            </Link>
          );
        })}
      </nav>

      <p className="mt-6 text-sm text-ink/70">{sorted.length}件</p>
      <div className="mt-2">
        <WorkIndex projects={sorted} />
      </div>
    </main>
  );
}
