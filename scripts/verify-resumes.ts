import assert from 'node:assert/strict';

import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import ResumeDownloads from '../app/components/ResumeDownloads';
const base = {
  id: 'bsms',
  title: 'BS/MS resume',
  description: 'Primary',
  primary: true,
  approved: false,
  publicUrl: '/resumes/test-bsms.pdf',
};
assert(
  !renderToStaticMarkup(createElement(ResumeDownloads, { variants: [base] })).includes('href=')
);
const html = renderToStaticMarkup(
  createElement(ResumeDownloads, {
    variants: [
      { ...base, approved: true },
      {
        ...base,
        id: 'new-grad',
        title: 'New-grad resume',
        primary: false,
        approved: true,
        publicUrl: '/resumes/test-new-grad.pdf',
      },
    ],
  })
);
assert.equal((html.match(/href=/g) || []).length, 4);
assert.equal((html.match(/download="/g) || []).length, 2);
assert(
  !renderToStaticMarkup(
    createElement(ResumeDownloads, {
      variants: [{ ...base, approved: true, publicUrl: '/resumes/../../private/original.pdf' }],
    })
  ).includes('href=')
);
console.log('Resume approval, variant view/download and private-path rejection passed');
