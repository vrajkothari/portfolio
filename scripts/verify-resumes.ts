import assert from 'node:assert/strict';

import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import ResumeDownloads from '../app/components/ResumeDownloads';
const base = {
  id: 'bsms',
  title: 'My resume',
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
    variants: [{ ...base, approved: true }],
  })
);
assert.equal((html.match(/href=/g) || []).length, 2);
assert.equal((html.match(/download="/g) || []).length, 1);
assert(
  !renderToStaticMarkup(
    createElement(ResumeDownloads, {
      variants: [{ ...base, approved: true, publicUrl: '/resumes/../../private/original.pdf' }],
    })
  ).includes('href=')
);
console.log('Resume approval, single resume view/download and private-path rejection passed');
