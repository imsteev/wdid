# WDID - What Did I Do?

A weekly activity report generator that uses Claude Code to automatically summarize your work in a git repository.

## Overview

WDID runs `claude -p "what did i do this week"` on a specified repository and saves the output to a markdown file, organized by week. Perfect for software engineers who want to track their work over time without manually writing reports.

## Features

- Automatic weekly report generation using Claude Code
- Organized markdown files by ISO week (e.g., `2025-W01.md`)
- Configurable repository path and prompt
- Cron job support for automated scheduling
- Simple setup and configuration

## Requirements

- [Bun](https://bun.sh) runtime installed
- [Claude Code](https://github.com/anthropics/claude-code) CLI installed and configured
- Access to a git repository you want to track

## Setup

### 1. Install Dependencies

First, make sure you have Bun installed:
```bash
curl -fsSL https://bun.sh/install | bash
```

### 2. Configure the Project

Create your configuration file from the example:
```bash
cp config.example.json config.json
```

Edit `config.json` with your settings:
```json
{
  "repoPath": "/path/to/your/repo",
  "reportsDir": "./reports",
  "prompt": "what did i do this week"
}
```

**Configuration options:**
- `repoPath`: Absolute path to the git repository you want to track
- `reportsDir`: Directory where reports will be saved (relative to this project)
- `prompt`: The prompt to send to Claude Code

### 3. Test Manual Run

Before setting up automation, test the generator manually:
```bash
bun run generate
```

This will:
1. Load your configuration
2. Run Claude Code on your repository
3. Save the report to `reports/YYYY-Wnn.md`

## Automated Weekly Reports

### Install Cron Job

To automatically generate reports every Monday at 9:00 AM:

1. Make the installation script executable:
```bash
chmod +x install-cron.sh
```

2. Run the installation script:
```bash
bun run install-cron
```

This will add a cron job that runs every Monday at 9 AM and logs output to `logs/cron.log`.

### Verify Cron Installation

Check that the cron job was installed:
```bash
crontab -l | grep "bun run generate"
```

### Customize Schedule

To change the schedule, edit the cron entry manually:
```bash
crontab -e
```

The default schedule is:
```
0 9 * * 1 cd /path/to/wdid && bun run generate >> logs/cron.log 2>&1
```

Common cron schedules:
- `0 9 * * 1` - Every Monday at 9:00 AM (default)
- `0 17 * * 5` - Every Friday at 5:00 PM
- `0 9 1 * *` - First day of every month at 9:00 AM

### Uninstall Cron Job

To remove the automated reports:
```bash
crontab -e
# Delete the line containing "bun run generate"
```

## Report Format

Reports are saved as markdown files with the following format:

```markdown
# Weekly Activity Report
**Week**: 2025-W01
**Repository**: /Users/you/projects/myrepo
**Generated**: 2025-01-06 09:00:00

---

[Claude's summary of your weekly activity]
```

Files are named using ISO week format: `YYYY-Wnn.md` (e.g., `2025-W01.md`)

## Troubleshooting

### "config.json not found"
Make sure you've created `config.json` from `config.example.json` and it's in the project root.

### "Repository path does not exist"
Check that the `repoPath` in your config.json points to a valid directory.

### "Failed to generate report"
- Ensure Claude Code is installed: `claude --version`
- Verify you're authenticated with Claude Code
- Check that the repository path is accessible
- Review error messages in `logs/cron.log` (if running from cron)

### Cron job not running
- Verify the cron job exists: `crontab -l`
- Check cron logs: `tail -f logs/cron.log`
- Ensure Bun is in your PATH for cron (may need to specify full path)
- Test manual run first: `bun run generate`

### Reports not appearing
- Check file permissions on the `reports/` directory
- Verify the `reportsDir` path in config.json
- Look for errors in `logs/cron.log`

## Project Structure

```
wdid/
├── package.json          # Project configuration
├── tsconfig.json         # TypeScript configuration
├── config.json           # Your configuration (gitignored)
├── config.example.json   # Configuration template
├── .gitignore           # Git ignore rules
├── README.md            # This file
├── install-cron.sh      # Cron installation script
├── src/
│   ├── index.ts         # Main entry point
│   ├── reportGenerator.ts  # Claude Code execution
│   └── fileManager.ts   # File operations
├── reports/             # Generated reports (gitignored)
│   ├── 2025-W01.md
│   └── ...
└── logs/                # Cron logs (auto-created)
    └── cron.log
```

## Future Enhancements

Potential features for future versions:
- Support for multiple repositories in one report
- Email integration for report delivery
- Web dashboard to view historical reports
- Analytics on commits, PRs, and files changed
- Custom prompts per repository
- Export to PDF or other formats

## License

MIT
