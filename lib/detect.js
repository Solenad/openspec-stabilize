/**
 * lib/detect.js
 * Detects the OpenSpec home directory based on platform.
 */
const path = require('path');
const os = require('os');

function getOpenSpecHome() {
  const platform = os.platform();
  if (platform === 'win32') {
    const localAppData = process.env.LOCALAPPDATA;
    if (!localAppData) {
      console.error('OpenSpec not found. Environment variable LOCALAPPDATA is not set.');
      return null;
    }
    return path.join(localAppData, 'openspec');
  }

  // Unix-like platforms (macOS, Linux)
  const xdgDataHome = process.env.XDG_DATA_HOME;
  if (xdgDataHome) {
    return path.join(xdgDataHome, 'openspec');
  }
  // Fallback to ~/.local/share/openspec
  const home = os.homedir();
  return path.join(home, '.local', 'share', 'openspec');
}

module.exports = { getOpenSpecHome };
