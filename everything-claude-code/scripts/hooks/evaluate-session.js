#!/usr/bin/env node
/**
 * Extract patterns from sessions
 */

'use strict';

const { readJSON, writeJSON } = require('../lib/utils');

async function main() {
  // Extract patterns from sessions
  const input = JSON.parse(process.stdin.read() || '{}');
  console.log(JSON.stringify({ success: true, hook: 'evaluate-session' }));
}

main().catch(err => {
  console.error(err.message);
  process.exit(1);
});
