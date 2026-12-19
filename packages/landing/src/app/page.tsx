import type { Metadata } from 'next';
import OpenSlidesApp from '@/components/OpenSlidesApp';

export const metadata: Metadata = {
  description:
    'Browse ready-to-use PowerPoint and Google Slides template systems, customize them live, and export editable .pptx decks locally.',
  alternates: { canonical: '/' },
};

export default function Home() {
  return <OpenSlidesApp />;
}
