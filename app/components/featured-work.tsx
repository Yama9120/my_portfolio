import Link from 'next/link';
import MediaLoop from './media-loop';
import WorkTags from './work-tags';
import { getProjectImages, type Project } from '@/app/lib/data/projects';

type FeaturedWorkProps = {
  project: Project;
  size: 'large' | 'medium';
};

/** トップで大きく見せる作品。size="large" は画像と説明を横に並べ、"medium" は2カラムの片側に収める。 */
export default function FeaturedWork({ project, size }: FeaturedWorkProps) {
  const all = getProjectImages(project);
  // トップの画面で1枚目を使っているので、ここでは2枚目から見せる
  const images = all.length > 1 ? [...all.slice(1), all[0]] : all;
  const large = size === 'large';

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group grid gap-5 ${large ? 'md:grid-cols-12 md:items-center md:gap-10' : ''}`}
    >
      <div
        data-reveal="wipe"
        className={`relative overflow-hidden bg-ink ${
          large ? 'aspect-[4/3] rounded-xl md:col-span-8 md:aspect-[16/9]' : 'aspect-[16/10] rounded-lg'
        }`}
      >
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
          <MediaLoop
            images={images}
            video={project.video}
            alt={project.title}
            sizes={large ? '(min-width: 1240px) 800px, 100vw' : '(min-width: 768px) 50vw, 100vw'}
          />
        </div>
      </div>

      <div className={large ? 'md:col-span-4' : ''} data-reveal style={{ '--reveal-delay': '200ms' } as React.CSSProperties}>
        <WorkTags project={project} />
        <h3
          className={`jp-heading mt-3 font-display font-black underline-offset-8 group-hover:underline ${
            large ? 'text-3xl md:text-4xl' : 'text-xl md:text-2xl'
          }`}
        >
          {project.title}
        </h3>
        <p className="mt-3 leading-relaxed text-ink/80">{project.description}</p>
        <p className="mt-2 text-sm leading-relaxed text-ink/60">{project.technologies.join('、')}</p>
        {large && (
          <p className="mt-6 inline-block rounded-md bg-main px-6 py-3 text-sm font-bold text-paper transition-colors group-hover:bg-sun group-hover:text-on-sun">
            くわしく見る
          </p>
        )}
      </div>
    </Link>
  );
}
