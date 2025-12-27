import { mkdir, writeFile, exists } from "node:fs/promises";
import { join } from "node:path";

/**
 * Get ISO week number from a date
 * Returns format: YYYY-Wnn (e.g., 2025-W01)
 */
export function getWeekFileName(date: Date = new Date()): string {
  // Get ISO week number (ISO 8601)
  const tempDate = new Date(date.getTime());
  tempDate.setHours(0, 0, 0, 0);
  // Set to nearest Thursday (ISO week date)
  tempDate.setDate(tempDate.getDate() + 4 - (tempDate.getDay() || 7));
  // Get year
  const yearStart = new Date(tempDate.getFullYear(), 0, 1);
  // Calculate week number
  const weekNo = Math.ceil(((tempDate.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  const year = tempDate.getFullYear();

  return `${year}-W${String(weekNo).padStart(2, '0')}.md`;
}

/**
 * Ensure the reports directory exists
 */
export async function ensureReportsDir(reportsDir: string): Promise<void> {
  try {
    const dirExists = await exists(reportsDir);
    if (!dirExists) {
      await mkdir(reportsDir, { recursive: true });
    }
  } catch (error) {
    throw new Error(`Failed to create reports directory: ${error}`);
  }
}

/**
 * Write a report to a markdown file
 */
export async function writeReport(
  reportsDir: string,
  fileName: string,
  content: string
): Promise<string> {
  try {
    await ensureReportsDir(reportsDir);
    const filePath = join(reportsDir, fileName);

    // Check if file already exists
    const fileExists = await exists(filePath);
    if (fileExists) {
      console.warn(`Warning: Report ${fileName} already exists. Overwriting...`);
    }

    await writeFile(filePath, content, "utf-8");
    return filePath;
  } catch (error) {
    throw new Error(`Failed to write report: ${error}`);
  }
}
