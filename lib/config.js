/**
 * lib/config.js
 * Handles OpenSpec project configuration modifications.
 */
const fs = require('fs');
const yaml = require('js-yaml');

/**
 * Update the schema entry in an OpenSpec config.yaml file.
 * If the file does not contain a schema line, it is added at the top.
 */
function updateProjectSchema(configPath, schemaName) {
  if (!fs.existsSync(configPath)) {
    console.warn(`Config file not found at ${configPath}. Skipping project schema update.`);
    return;
  }
  const content = fs.readFileSync(configPath, 'utf8');
  const lines = content.split(/\r?\n/);
  let schemaUpdated = false;
  const newLines = lines.map((line) => {
    if (line.startsWith('schema:')) {
      schemaUpdated = true;
      return `schema: ${schemaName}`;
    }
    return line;
  });
  if (!schemaUpdated) {
    newLines.unshift(`schema: ${schemaName}`);
  }
  const newContent = newLines.join('\n');
  fs.writeFileSync(configPath, newContent, 'utf8');
  console.log(`Project config updated: schema set to ${schemaName}`);
}

module.exports = { updateProjectSchema };
