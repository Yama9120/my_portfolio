import type { ProjectCategory, ProjectTeam } from './data/projects';

export const categoryLabels: Record<ProjectCategory, string> = {
  game: 'ゲーム',
  service: 'Webサービス',
  design: 'デザイン',
  other: 'その他',
};

export const teamLabels: Record<ProjectTeam, string> = {
  solo: '個人開発',
  team: 'チーム開発',
};

/** 作品一覧ページ（/works）の絞り込み。category が無いものは全件 */
export const workFilters: { label: string; href: string; slug?: string; category?: ProjectCategory }[] = [
  { label: 'All', href: '/works' },
  { label: 'Game', href: '/works/game', slug: 'game', category: 'game' },
  { label: 'Web', href: '/works/web', slug: 'web', category: 'service' },
  { label: 'Design', href: '/works/design', slug: 'design', category: 'design' },
  { label: 'Other', href: '/works/other', slug: 'other', category: 'other' },
];
