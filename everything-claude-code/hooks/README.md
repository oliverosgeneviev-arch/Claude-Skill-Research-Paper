# Hooks

Trigger-based automations for Claude Code sessions.

## Available Hooks

- `hooks.json` - All hooks config (PreToolUse, PostToolUse, Stop, etc.)
- `memory-persistence/` - Session lifecycle hooks
- `strategic-compact/` - Compaction suggestions

## Hook Types

- **PreToolUse** - Runs before a tool is called
- **PostToolUse** - Runs after a tool completes
- **Stop** - Runs when the session ends
- **SessionStart** - Runs when a session begins

## Customization

See `hooks.json` for configuration and individual hook directories for implementation details.
