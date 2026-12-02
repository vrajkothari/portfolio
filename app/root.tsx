import { Links, Meta, Outlet, Scripts, ScrollRestoration } from '@remix-run/react';

import Navigation from '~/components/Navigation';
import { metadata } from '~/lib/seo';

import styles from './css/index.css?url';

export function links() {
  return [
    { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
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

        <footer className="site-footer">
          <div className="page-container footer-layout">
            <div>
              <p className="footer-name">Vraj Kothari</p>
              <p className="meta-text">Software engineering & applied AI</p>
            </div>
            <div className="footer-links">
              <a href="mailto:vrjkothari22@gmail.com">Email</a>
              <a
                href="https://linkedin.com/in/vraj-kothari"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a href="https://github.com/vrajkothari" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </div>
            <p className="meta-text footer-copyright">
              © {import.meta.env.VITE_BUILD_YEAR} Vraj Kothari
            </p>
          </div>
        </footer>

        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
