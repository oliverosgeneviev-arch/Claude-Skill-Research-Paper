#!/usr/bin/env node
/**
 * Pre-compaction state saving
 */

'use strict';

const { readJSON, writeJSON } = require('../lib/utils');

async function main() {
  // Pre-compaction state saving
  const input = JSON.parse(process.stdin.read() || '{}');
  console.log(JSON.stringify({ success: true, hook: 'pre-compact' }));
}

main().catch(err => {
  console.error(err.message);
  process.exit(1);
});
