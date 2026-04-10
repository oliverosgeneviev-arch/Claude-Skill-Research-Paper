/**
 * Cross-platform file/path/system utilities
 */

const path = require('path');
const fs = require('fs');
const os = require('os');

/**
 * Get the home directory cross-platform
 */
function getHomeDir() {
  return os.homedir();
}

/**
 * Resolve a path relative to the project root
 */
function resolvePath(...parts) {
  return path.resolve(...parts);
}

/**
 * Check if a file exists
 */
function fileExists(filePath) {
  return fs.existsSync(filePath);
}

/**
 * Read a JSON file safely
 */
function readJSON(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return null;
  }
}

/**
 * Write a JSON file
 */
function writeJSON(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

module.exports = { getHomeDir, resolvePath, fileExists, readJSON, writeJSON };
