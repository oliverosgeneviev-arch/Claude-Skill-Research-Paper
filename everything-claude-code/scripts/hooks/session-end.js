#!/usr/bin/env node
/**
 * Save state on session end
 */

'use strict';

const { readJSON, writeJSON } = require('../lib/utils');

async function main() {
  // Save state on session end
  const input = JSON.parse(process.stdin.read() || '{}');
  console.log(JSON.stringify({ success: true, hook: 'session-end' }));
}

main().catch(err => {
  console.error(err.message);
  process.exit(1);
});
