/**
 * lib/verify.js
 * Verifies that schema, skill, and command files are installed correctly.
 */
const fs = require('fs');
const path = require('path');

function checkExists(p) {
  return fs.existsSync(p);
}

function verifyInstallation(openSpecHome) {
  const results = [];
  // Schema
  const schemaPath = path.join(openSpecHome, 'schemas', 'stabilize-workflow');
  const schemaExists = checkExists(schemaPath);
  results.push(`${schemaExists ? '✓' : '✗'} Schema installed`);

  // Skill
  const skillPath = path.join(openSpecHome, 'skills', 'openspec-opsx-stabilize');
  const skillExists = checkExists(skillPath);
  results.push(`${skillExists ? '✓' : '✗'} Skill installed`);

  // Command
  const commandPath = path.join(openSpecHome, 'command', 'opsx-stabilize.md');
  const commandExists = checkExists(commandPath);
  results.push(`${commandExists ? '✓' : '✗'} Command installed`);

  return results.join('\n');
}

module.exports = { verifyInstallation };
