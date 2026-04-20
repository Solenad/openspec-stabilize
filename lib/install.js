/**
 * lib/install.js
 * Handles copying files/directories with conflict detection and optional force overwrite.
 */
const fs = require('fs');
const path = require('path');
const readline = require('readline');
const prompt = require('./prompt');

/** Ensure a directory exists, creating it recursively if needed */
function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

/** Copy a file or directory from src to dest.
 * If dest exists and force is false, invoke conflict prompt.
 */
async function copyWithConflict(src, dest, force = false) {
  const srcStat = fs.statSync(src);
  const exists = fs.existsSync(dest);

  if (exists && !force) {
    // Ask user what to do
    const choice = await prompt.askConflictResolution(dest);
    if (choice === 'A') {
      console.log('Installation aborted by user.');
      process.exit(1);
    }
    if (choice === 'S') {
      // Skip this item
      return;
    }
    if (choice === 'B') {
      // Backup existing file/directory
      const backupPath = `${dest}.v${require('../package.json').version}.backup`;
      fs.renameSync(dest, backupPath);
    }
    // Overwrite (choice O or after backup)
    // Remove existing before copying
    if (srcStat.isDirectory()) {
      fs.rmSync(dest, { recursive: true, force: true });
    } else {
      fs.unlinkSync(dest);
    }
  }

  // Perform copy
  if (srcStat.isDirectory()) {
    copyDirectoryRecursive(src, dest);
  } else {
    // Ensure parent directory exists
    ensureDir(path.dirname(dest));
    fs.copyFileSync(src, dest);
  }
}

function copyDirectoryRecursive(srcDir, destDir) {
  ensureDir(destDir);
  const entries = fs.readdirSync(srcDir, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDirectoryRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

module.exports = { ensureDir, copyWithConflict };
