#!/usr/bin/env node
/**
 * Run all tests
 */

'use strict';

const { readdirSync } = require('fs');
const { join } = require('path');
const { execSync } = require('child_process');

const testDirs = ['lib', 'hooks'];
let passed = 0;
let failed = 0;

for (const dir of testDirs) {
  const dirPath = join(__dirname, dir);
  let files;
  try {
    files = readdirSync(dirPath).filter(f => f.endsWith('.test.js'));
  } catch {
    continue;
  }

  for (const file of files) {
    const filePath = join(dirPath, file);
    try {
      execSync(`node ${filePath}`, { stdio: 'inherit' });
      passed++;
    } catch {
      failed++;
    }
  }
}

console.log(`\nResults: ${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
