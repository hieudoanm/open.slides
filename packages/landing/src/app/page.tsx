import type { Metadata } from 'next';
import OpenSlidesApp from '@/components/OpenSlidesApp';

export const metadata: Metadata = {
  description:
    'Browse ready-to-use wide presentation and vertical social template systems, customize them live, and export editable 16:9 or 9:16 .pptx decks locally.',
  alternates: { canonical: '/' },
};

export default function Home() {
  return <OpenSlidesApp />;
}
