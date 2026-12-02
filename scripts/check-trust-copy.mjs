#!/usr/bin/env node
/* Plain text check for the trust and conversion copy: no dashes, slashes,
   ampersands, semicolons, brackets, colons or characters outside printable
   ASCII. Also holds the expanded copy to the lengths the pages were briefed at. */

import { howItWorksPage, howWeWork, trustStrings, whySetsApart, wordCount } from '../app/lib/trust.js';

const FORBIDDEN = new Set(['-', '/', '&', ';', ':', '(', ')', '[', ']', '{', '}']);
let failures = 0;
const fail = (m) => {
  failures += 1;
  console.log(`FAIL ${m}`);
};

for (const [field, text] of trustStrings()) {
  for (const ch of text) {
    if (FORBIDDEN.has(ch) || ch.charCodeAt(0) > 126) fail(`${field} has ${JSON.stringify(ch)}: ${text.slice(0, 60)}`);
  }
}
for (const s of howWeWork.steps) {
  const n = wordCount(s.long);
  if (n < 120 || n > 150) fail(`step "${s.title}" is ${n} words (120 to 150)`);
}
for (const f of whySetsApart.features) {
  const n = wordCount(f.long);
  if (n < 100 || n > 150) fail(`feature "${f.title}" is ${n} words (100 to 150)`);
}
if (howItWorksPage.faqs.length !== 6) fail(`how it works has ${howItWorksPage.faqs.length} FAQs (6)`);
for (const [k, max] of [['metaDescription', 155]]) {
  if (howItWorksPage[k].length > max) fail(`howItWorksPage.${k} is ${howItWorksPage[k].length} chars`);
}

console.log(`check-trust-copy: ${trustStrings().length} string(s) checked, ${failures} problem(s).`);
if (failures) process.exit(1);
