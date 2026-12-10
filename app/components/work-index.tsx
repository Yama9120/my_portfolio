import Image from 'next/image';
import Link from 'next/link';
import WorkTags from './work-tags';
import type { Project } from '@/app/lib/data/projects';

/** 作品の一覧。1行ごとにサムネイル・種類・タイトル・説明を並べる。 */
export default function WorkIndex({ projects }: { projects: Project[] }) {
  return (
    <ul className="divide-y divide-ink/10">
      {projects.map((project) => (
        <li key={project.slug} data-reveal>
          <Link
            href={`/projects/${project.slug}`}
            className="group grid grid-cols-[6.5rem_1fr] items-center gap-x-4 py-4 md:grid-cols-[13rem_1fr] md:gap-x-8 md:py-5"
          >
            <span className="relative block aspect-[16/10] overflow-hidden rounded-xl bg-band">
              {project.imageUrl ? (
                <Image
                  src={project.imageUrl}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 208px, 104px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              ) : (
                <span className="absolute inset-0 flex items-center justify-center whitespace-pre-line p-2 text-center font-display text-[11px] font-bold leading-snug text-white md:text-base">
                  {project.thumbnailText ?? project.title}
                </span>
              )}
            </span>

            <span className="min-w-0">
              <WorkTags project={project} />
              <span className="jp-heading mt-2 block font-display text-base font-bold underline-offset-4 group-hover:underline md:text-xl">
                {project.title}
              </span>
              <span className="mt-1 block text-[13px] leading-relaxed text-ink/70 md:text-sm">
                {project.description}
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-ink/55 max-md:hidden">
                {project.technologies.join('、')}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
