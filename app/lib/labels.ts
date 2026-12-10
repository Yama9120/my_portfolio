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

/**
 * 作品一覧ページ（/works）の絞り込み。categories が無いものは全件。
 * デザインは件数が少ないので、Others にまとめている（作品に付くラベルは「デザイン」のまま）。
 */
export const workFilters: { label: string; href: string; slug?: string; categories?: ProjectCategory[] }[] = [
  { label: 'All', href: '/works' },
  { label: 'Game', href: '/works/game', slug: 'game', categories: ['game'] },
  { label: 'Web', href: '/works/web', slug: 'web', categories: ['service'] },
  { label: 'Others', href: '/works/other', slug: 'other', categories: ['design', 'other'] },
];
