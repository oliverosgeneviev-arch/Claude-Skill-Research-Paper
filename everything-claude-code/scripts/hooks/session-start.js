#!/usr/bin/env node
/**
 * Load context on session start
 */

'use strict';

const { readJSON, writeJSON } = require('../lib/utils');

async function main() {
  // Load context on session start
  const input = JSON.parse(process.stdin.read() || '{}');
  console.log(JSON.stringify({ success: true, hook: 'session-start' }));
}

main().catch(err => {
  console.error(err.message);
  process.exit(1);
});
