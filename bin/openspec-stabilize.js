#!/usr/bin/env node

/**
 * openspec-stabilize CLI
 * Supports `init` and `update` commands with flags:
 *   --global   Install only to global OpenSpec directories
 *   --project  Install only to the current project (if an OpenSpec project is detected)
 *   --force    Overwrite any existing files without prompting
 */

const path = require('path');
const fs = require('fs');
const os = require('os');

// Local lib modules (will be created later)
const detect = require('../lib/detect');
const installer = require('../lib/install');
const verifier = require('../lib/verify');
const prompt = require('../lib/prompt');
const config = require('../lib/config');

// Helper for exit with code and message
function exit(code, message) {
  if (message) console.error(message);
  process.exit(code);
}

// Parse command line args
const args = process.argv.slice(2);
if (args.length === 0) {
  console.log('Usage: openspec-stabilize <command> [options]');
  console.log('Commands: init, update');
  console.log('Options: --global, --project, --force');
  process.exit(0);
}

const command = args[0];
const flags = {
  global: args.includes('--global'),
  project: args.includes('--project'),
  force: args.includes('--force'),
};

async function runInit() {
  // Resolve OpenSpec home directory
  const openSpecHome = detect.getOpenSpecHome();
  if (!openSpecHome) {
    exit(2, 'OpenSpec not found. Please install OpenSpec first.');
  }

  // Sources (relative to package root)
  const srcSchema = path.resolve(__dirname, '..', 'schemas', 'stabilize-workflow');
  const srcSkill = path.resolve(__dirname, '..', 'skills', 'openspec-opsx-stabilize');
  const srcCommand = path.resolve(__dirname, '..', 'templates', 'command', 'opsx-stabilize.md');

  // Destinations
  const destSchema = path.join(openSpecHome, 'schemas', 'stabilize-workflow');
  const destSkill = path.join(openSpecHome, 'skills', 'openspec-opsx-stabilize');
  const destCommand = path.join(openSpecHome, 'command');

  // Ensure directories exist
  installer.ensureDir(destSchema);
  installer.ensureDir(destSkill);
  installer.ensureDir(destCommand);

  // Copy files with conflict handling
  await installer.copyWithConflict(srcSchema, destSchema, flags.force);
  await installer.copyWithConflict(srcSkill, destSkill, flags.force);
  await installer.copyWithConflict(srcCommand, path.join(destCommand, 'opsx-stabilize.md'), flags.force);

  // Project configuration (if not --global only)
  if (!flags.global) {
    const cwd = process.cwd();
    const projectConfigPath = path.join(cwd, 'openspec', 'config.yaml');
    if (fs.existsSync(projectConfigPath)) {
      // Update schema field in config.yaml
      config.updateProjectSchema(projectConfigPath, 'stabilize-workflow');
      // Copy skill and command into project .opencode if needed
      const projectSkillDest = path.join(cwd, '.opencode', 'skills', 'openspec-opsx-stabilize');
      const projectCommandDest = path.join(cwd, '.opencode', 'command');
      installer.ensureDir(projectSkillDest);
      installer.ensureDir(projectCommandDest);
      await installer.copyWithConflict(srcSkill, projectSkillDest, flags.force);
      await installer.copyWithConflict(srcCommand, path.join(projectCommandDest, 'opsx-stabilize.md'), flags.force);
    } else {
      console.warn('No OpenSpec project detected in current directory; skipping project configuration.');
    }
  }

  // Verification
  const verification = verifier.verifyInstallation(openSpecHome);
  console.log('\nInstallation verification:\n' + verification);
}

async function runUpdate() {
  // For now, just re-run init with --force to overwrite
  flags.force = true;
  await runInit();
  console.log('Update complete.');
}

(async () => {
  try {
    if (command === 'init') {
      await runInit();
    } else if (command === 'update') {
      await runUpdate();
    } else {
      exit(1, `Unknown command: ${command}`);
    }
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
})();
