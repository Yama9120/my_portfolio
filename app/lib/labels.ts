import type { ProjectCategory, ProjectTeam } from './data/projects';

export const categoryLabels: Record<ProjectCategory, string> = {
  game: 'ゲーム',
  service: 'Webサービス',
  other: 'その他',
};

export const teamLabels: Record<ProjectTeam, string> = {
  solo: '個人開発',
  team: 'チーム開発',
};
