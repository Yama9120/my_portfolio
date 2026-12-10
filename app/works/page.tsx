import type { Metadata } from 'next';
import WorksList from './works-list';

export const metadata: Metadata = { title: 'Works' };

export default function WorksPage() {
  return <WorksList />;
}
