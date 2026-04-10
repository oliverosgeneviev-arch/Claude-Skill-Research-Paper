#!/usr/bin/env node
/**
 * Interactive package manager setup
 */

'use strict';

const { getAvailable, detectPackageManager } = require('./lib/package-manager');
const { writeJSON } = require('./lib/utils');
const readline = require('readline');

async function main() {
  const available = getAvailable();
  const detected = detectPackageManager();

  console.log(`Detected package manager: ${detected}`);
  console.log(`Available package managers: ${available.join(', ')}`);

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  rl.question(`Select package manager [${available.join('/')}] (default: ${detected}): `, (answer) => {
    const selected = answer.trim() || detected;
    if (!available.includes(selected)) {
      console.error(`Invalid selection: ${selected}`);
      process.exit(1);
    }
    writeJSON('.package-manager', { packageManager: selected });
    console.log(`Package manager set to: ${selected}`);
    rl.close();
  });
}

main().catch(err => {
  console.error(err.message);
  process.exit(1);
});
