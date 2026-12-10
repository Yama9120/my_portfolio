import type { Project, ProjectCategory } from '@/app/lib/data/projects';
import { categoryLabels, teamLabels } from '@/app/lib/labels';

// 種類ごとの色。ゲーム = 黄、Webサービス = 青、デザイン = 文字色、その他 = 薄いグレー
const categoryStyles: Record<ProjectCategory, string> = {
  game: 'bg-sun text-on-sun',
  service: 'bg-main text-paper',
  design: 'bg-ink text-paper',
  other: 'bg-ink/15 text-ink',
};

const pill = 'rounded px-2.5 py-0.5 text-xs font-bold leading-relaxed';

/** 作品の種類・個人/チーム・状態（開発中、優勝など）をまとめて並べる */
export default function WorkTags({ project }: { project: Project }) {
  const state = project.status ?? project.badge;
  return (
    <span className="flex flex-wrap items-center gap-2">
      <span className={`${pill} ${categoryStyles[project.category]}`}>{categoryLabels[project.category]}</span>
      {project.team && <span className={`${pill} border border-ink/30`}>{teamLabels[project.team]}</span>}
      {state && (
        <span className="inline-flex items-center gap-1.5 text-xs font-bold">
          <span aria-hidden className="size-2 rounded-full bg-sun" />
          {state}
        </span>
      )}
    </span>
  );
}
