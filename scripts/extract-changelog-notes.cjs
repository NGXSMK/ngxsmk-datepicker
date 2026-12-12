#!/usr/bin/env node
'use strict';

/**
 * Extracts the release notes section for a given version from CHANGELOG.md.
 * Usage: node scripts/extract-changelog-notes.cjs 3.0.9
 */
const fs = require('node:fs');
const path = require('node:path');

const rawTag = process.argv[2] || '';
const version = rawTag.replace(/^v/, '').trim();
if (!version) {
  process.exit(0);
}

const changelogPath = path.join(__dirname, '..', 'CHANGELOG.md');
if (!fs.existsSync(changelogPath)) {
  process.exit(0);
}

const lines = fs.readFileSync(changelogPath, 'utf8').replace(/\r\n/g, '\n').split('\n');
const headerPrefix = `## [${version}]`;
const startIdx = lines.findIndex((line) => line.startsWith(headerPrefix));
if (startIdx === -1) {
  process.exit(0);
}

const bodyLines = [];
for (let i = startIdx + 1; i < lines.length; i++) {
  if (lines[i].startsWith('## [')) {
    break;
  }
  bodyLines.push(lines[i]);
}

const body = bodyLines.join('\n').trim();
if (body) {
  process.stdout.write(body + '\n');
}
