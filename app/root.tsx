import { Links, Meta, Outlet, Scripts, ScrollRestoration } from '@remix-run/react';

import Navigation from '~/components/Navigation';
import { metadata } from '~/lib/seo';

import styles from './css/index.css?url';

export function links() {
  return [
    { rel: 'icon', href: '/favicon.ico', type: 'image/x-icon' },
    {
      rel: 'stylesheet',
      href: styles,
    },
  ];
}

export const meta = () => metadata('/');

export default function App() {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Navigation />
        {/* Main Content */}
        <main id="main-content" tabIndex={-1}>
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="bg-slate-950 text-slate-400 py-12 mt-20 border-t border-slate-800">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <div className="flex flex-wrap justify-center gap-6 mb-6">
              <a
                href="https://github.com/vrajkothari"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-400 transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/vraj-kothari"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-400 transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="mailto:vrjkothari22@gmail.com"
                className="hover:text-cyan-400 transition-colors"
              >
                Email
              </a>
            </div>
            <p className="text-sm">
              © {import.meta.env.VITE_BUILD_YEAR} Vraj Kothari. Built with Remix & React.
            </p>
          </div>
        </footer>

        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
