import Link from 'next/link';
import type { FC } from 'react';

const NotFound: FC = () => (
  <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-5 text-center">
    <p className="text-primary text-sm font-bold tracking-[0.3em] uppercase">
      404
    </p>
    <h1 className="text-4xl font-black tracking-tight">Slide not found</h1>
    <p className="text-base-content/60 max-w-md">
      The page you are looking for is not part of this deck.
    </p>
    <Link href="/" className="btn btn-primary">
      Back to templates
    </Link>
  </main>
);

export default NotFound;
