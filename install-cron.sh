#!/bin/bash

# Get the absolute path to the project directory
PROJECT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Create logs directory if it doesn't exist
mkdir -p "$PROJECT_DIR/logs"

# Define the cron job
CRON_JOB="0 9 * * 1 cd \"$PROJECT_DIR\" && bun run generate >> \"$PROJECT_DIR/logs/cron.log\" 2>&1"

# Check if cron job already exists
if crontab -l 2>/dev/null | grep -F "bun run generate" > /dev/null; then
  echo "Cron job already exists. Updating..."
  # Remove old entry and add new one
  (crontab -l 2>/dev/null | grep -v "bun run generate"; echo "$CRON_JOB") | crontab -
else
  echo "Installing new cron job..."
  # Add new cron job to existing crontab
  (crontab -l 2>/dev/null; echo "$CRON_JOB") | crontab -
fi

echo "Cron job installed successfully!"
echo "The report will run every Monday at 9:00 AM"
echo ""
echo "Current crontab:"
crontab -l | grep "bun run generate"
echo ""
echo "Logs will be written to: $PROJECT_DIR/logs/cron.log"
