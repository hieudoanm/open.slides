import type { FC } from 'react';

const Footer: FC = () => (
  <footer className="footer footer-center bg-base-200 text-base-content/70 border-base-300 border-t px-4 py-8">
    <div>
      <p className="text-base-content font-bold">Open Slides</p>
      <p>Ready-to-use presentation systems for PowerPoint and Google Slides.</p>
      <p className="text-xs">
        Templates are generated locally in your browser. No account or upload
        required.
      </p>
    </div>
  </footer>
);

export default Footer;
