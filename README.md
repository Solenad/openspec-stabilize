# openspec-stabilize

A CLI tool that adds a stabilization phase to the OpenSpec workflow.

## Features

- **init** command installs the `stabilize-workflow` schema, skill, and command globally.
- Supports project configuration (updates `openspec/config.yaml` and copies skill/command into the project).
- Interactive conflict resolution `[O]verwrite`, `[B]ackup`, `[S]kip`, `[A]bort`.
- `--global`, `--project`, and `--force` flags for granular control.
- `update` command re‑installs the latest version (uses `--force`).
- Cross‑platform detection (Windows via `%LOCALAPPDATA%`, Unix via `$XDG_DATA_HOME` or `~/.local/share`).
- Post‑install verification ensures schema, skill, and command are correctly placed.

## Installation

```bash
npm install -g openspec-stabilize
```

## Usage

```bash
# Install globally and configure current project (default)
npx openspec-stabilize init

# Only install globally
npx openspec-stabilize init --global

# Only configure project (skip global)
npx openspec-stabilize init --project

# Force overwrite all conflicting files
npx openspec-stabilize init --force

# Update to latest version
npx openspec-stabilize update
```

## Development

```bash
# Install dev dependencies
npm install

# Run tests
npx vitest
```

## License

MIT
