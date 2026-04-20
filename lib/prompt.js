/**
 * lib/prompt.js
 * Provides interactive prompts for conflict resolution.
 */
const readline = require('readline');

function askConflictResolution(targetPath) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    const question = `File conflict at ${targetPath}. Choose an action: [O]verwrite, [B]ackup, [S]kip, [A]bort: `;
    rl.question(question, (answer) => {
      rl.close();
      const choice = answer.trim().toUpperCase();
      if (['O', 'B', 'S', 'A'].includes(choice)) {
        resolve(choice);
      } else {
        console.log('Invalid choice, defaulting to abort.');
        resolve('A');
      }
    });
  });
}

module.exports = { askConflictResolution };
