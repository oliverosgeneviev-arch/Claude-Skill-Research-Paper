/**
 * Package manager detection and selection utilities
 */

const { fileExists } = require('./utils');
const { execSync } = require('child_process');

const PACKAGE_MANAGERS = ['pnpm', 'yarn', 'npm', 'bun'];

/**
 * Detect which package manager is used in the current project
 */
function detectPackageManager(cwd = process.cwd()) {
  if (fileExists(`${cwd}/pnpm-lock.yaml`)) return 'pnpm';
  if (fileExists(`${cwd}/yarn.lock`)) return 'yarn';
  if (fileExists(`${cwd}/bun.lockb`)) return 'bun';
  if (fileExists(`${cwd}/package-lock.json`)) return 'npm';
  return 'npm';
}

/**
 * Check if a package manager is installed
 */
function isInstalled(pm) {
  try {
    execSync(`${pm} --version`, { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

/**
 * Get available package managers
 */
function getAvailable() {
  return PACKAGE_MANAGERS.filter(isInstalled);
}

module.exports = { detectPackageManager, isInstalled, getAvailable, PACKAGE_MANAGERS };
