import { $ } from "bun";

export interface ReportConfig {
  repoPath: string;
  prompt: string;
}

/**
 * Format the report with metadata header
 */
export function formatReport(
  output: string,
  repoPath: string,
  weekFileName: string
): string {
  const now = new Date();
  const formattedDate = now.toISOString().replace('T', ' ').substring(0, 19);
  const week = weekFileName.replace('.md', '');

  return `# Weekly Activity Report
**Week**: ${week}
**Repository**: ${repoPath}
**Generated**: ${formattedDate}

---

${output}
`;
}

/**
 * Generate a report by running claude in the specified repository
 */
export async function generateReport(config: ReportConfig): Promise<string> {
  try {
    // Execute claude command in the target repository
    const result = await $`cd ${config.repoPath} && claude -p ${config.prompt}`.text();

    return result;
  } catch (error: any) {
    // If the command fails, capture stderr if available
    const errorMessage = error.stderr?.toString() || error.message || String(error);
    throw new Error(`Failed to generate report: ${errorMessage}`);
  }
}
