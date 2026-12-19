import Link from 'next/link';
import type { FC } from 'react';
import { PiPresentationChart } from 'react-icons/pi';
import ThemeToggle from './ThemeToggle';

const Navbar: FC = () => (
  <header className="navbar bg-base-100/85 border-base-300 sticky top-0 z-40 border-b backdrop-blur-xl">
    <div className="mx-auto flex w-full max-w-7xl items-center px-4">
      <div className="flex-1">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-black tracking-tight">
          <span className="bg-primary text-primary-content flex h-8 w-8 items-center justify-center rounded-xl">
            <PiPresentationChart className="h-5 w-5" />
          </span>
          Open Slides
        </Link>
      </div>
      <nav
        className="hidden items-center gap-6 text-sm font-semibold md:flex"
        aria-label="Primary navigation">
        <Link
          href="/#templates"
          className="hover:text-primary transition-colors">
          Templates
        </Link>
        <Link
          href="/#workflow"
          className="hover:text-primary transition-colors">
          Workflow
        </Link>
        <Link href="/#faq" className="hover:text-primary transition-colors">
          FAQ
        </Link>
      </nav>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <Link
          href="/#templates"
          className="btn btn-primary btn-sm hidden sm:inline-flex">
          Browse templates
        </Link>
      </div>
    </div>
  </header>
);

export default Navbar;
