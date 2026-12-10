import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import MediaLoop from '@/app/components/media-loop';
import { getProjectBySlug, getProjectImages, projects } from '@/app/lib/data/projects';
import WorkTags from '@/app/components/work-tags';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return { title: project.title, description: project.description };
}

/** 「・」で始まる行は箇条書き、それ以外は段落としてまとめる */
function toBlocks(text: string) {
  const blocks: ({ type: 'paragraph'; text: string } | { type: 'list'; items: string[] })[] = [];
  text.split('\n').forEach((line) => {
    if (!line.trim()) return;
    if (line.startsWith('・')) {
      const last = blocks[blocks.length - 1];
      if (last?.type === 'list') last.items.push(line.slice(1));
      else blocks.push({ type: 'list', items: [line.slice(1)] });
    } else {
      blocks.push({ type: 'paragraph', text: line });
    }
  });
  return blocks;
}

function getYouTubeId(url: string) {
  return url.match(/(?:youtu\.be\/|[?&]v=|embed\/)([\w-]{11})/)?.[1];
}

const backLinkClass =
  'inline-flex items-center gap-2 rounded-md border-2 border-ink px-5 py-2.5 text-sm font-bold transition-colors hover:bg-ink hover:text-paper';

const subheadingClass = 'font-display text-xl font-black md:text-2xl';

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const images = getProjectImages(project);
  const hasMedia = images.length > 0 || Boolean(project.video);
  const youTubeId = project.videoUrl ? getYouTubeId(project.videoUrl) : undefined;
  // 1枚目は上の大きな枠で見せているので、「画面」には2枚目以降を並べる
  const galleryImages = images.slice(1);
  const blocks = toBlocks(project.detailedDescription);

  const index = projects.findIndex((entry) => entry.slug === slug);
  const next = projects[(index + 1) % projects.length];

  const links = [
    project.serviceUrl && { label: 'サービスを開く', href: project.serviceUrl },
    project.githubUrl && { label: 'GitHub でソースコードを見る', href: project.githubUrl },
    project.videoUrl && !youTubeId && { label: 'プレイ動画を見る', href: project.videoUrl },
    ...(project.articles ?? []).map((article) => ({ label: `Qiita：${article.title}`, href: article.url })),
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <main>
      <article className="mx-auto max-w-[1240px] px-5 pt-24 md:px-8 md:pt-28">
        <Link href="/#works" className={backLinkClass}>
          <span aria-hidden>←</span>
          作品一覧にもどる
        </Link>

        <header className="mt-8 md:mt-10">
          <WorkTags project={project} />
          <h1 className="jp-heading mt-3 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-black leading-[1.3]">
            {project.title}
          </h1>
          <p className="jp-heading mt-3 max-w-[40em] text-base leading-relaxed text-ink/80 md:text-lg md:leading-relaxed">
            {project.description}
          </p>
        </header>

        {hasMedia && (
          <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-xl bg-ink md:mt-12 md:aspect-[16/9]">
            <MediaLoop
              images={images}
              video={project.video}
              alt={project.title}
              sizes="(min-width: 1240px) 1176px, 100vw"
              priority
            />
          </div>
        )}

        <div className="mt-10 grid gap-x-10 gap-y-10 md:mt-16 md:grid-cols-12">
          <div className="md:col-span-8">
            <h2 className={subheadingClass}>概要</h2>
            <div className="mt-4 max-w-[42em] space-y-5 leading-loose">
              {blocks.map((block, blockIndex) =>
                block.type === 'paragraph' ? (
                  <p key={blockIndex}>{block.text}</p>
                ) : (
                  <ul key={blockIndex} className="space-y-3">
                    {block.items.map((item) => (
                      <li key={item} className="grid grid-cols-[1.25rem_1fr]">
                        <span aria-hidden className="mt-[0.8em] size-2 rounded-full bg-sun" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ),
              )}
            </div>
          </div>

          <aside className="rounded-xl bg-surface p-6 md:col-span-4 md:sticky md:top-20 md:self-start">
            <h2 className="font-bold">使用技術</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li key={tech} className="rounded bg-paper px-3 py-1 text-sm">
                  {tech}
                </li>
              ))}
            </ul>

            {links.length > 0 && (
              <>
                <h2 className="mt-8 font-bold">リンク</h2>
                <ul className="mt-2 space-y-2.5">
                  {links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[15px] font-bold leading-relaxed text-main underline decoration-main/40 decoration-2 underline-offset-4 hover:decoration-main"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </aside>
        </div>

        {youTubeId && (
          <section className="mt-16 md:mt-24">
            <h2 className={subheadingClass}>プレイ動画</h2>
            <div className="relative mt-5 aspect-video overflow-hidden rounded-xl bg-ink">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${youTubeId}`}
                title={`${project.title} のプレイ動画`}
                loading="lazy"
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            </div>
          </section>
        )}

        {galleryImages.length > 0 && (
          <section className="mt-16 md:mt-24">
            <h2 className={subheadingClass}>画面</h2>
            <ul className="mt-5 grid gap-4 md:grid-cols-2 md:gap-6">
              {galleryImages.map((src, imageIndex) => (
                <li key={src} data-reveal="wipe" className="relative aspect-[16/10] overflow-hidden rounded-lg bg-ink">
                  <Image
                    src={src}
                    alt={`${project.title} の画面 ${imageIndex + 2}`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>

      <nav className="mx-auto mt-20 flex max-w-[1240px] flex-wrap items-center justify-between gap-x-10 gap-y-6 px-5 md:mt-28 md:px-8">
        <Link href="/#works" className={backLinkClass}>
          <span aria-hidden>←</span>
          作品一覧にもどる
        </Link>
        <Link href={`/projects/${next.slug}`} className="group ml-auto text-right">
          <span className="block text-sm text-ink/70">次の作品</span>
          <span className="jp-heading block font-display text-xl font-black underline-offset-4 group-hover:underline md:text-2xl">
            {next.title}
          </span>
        </Link>
      </nav>
    </main>
  );
}
