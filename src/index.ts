import { readFile, access } from "node:fs/promises";
import { resolve } from "node:path";
import { constants } from "node:fs";
import { generateReport, formatReport } from "./reportGenerator";
import { getWeekFileName, writeReport } from "./fileManager";

interface Config {
  repoPath: string;
  reportsDir: string;
  prompt: string;
}

/**
 * Load and validate configuration
 */
async function loadConfig(): Promise<Config> {
  const configPath = resolve(process.cwd(), "config.json");

  try {
    await access(configPath, constants.F_OK);
  } catch {
    console.error("Error: config.json not found.");
    console.error("Please create config.json from config.example.json and update the settings.");
    process.exit(1);
  }

  try {
    const configContent = await readFile(configPath, "utf-8");
    const config = JSON.parse(configContent) as Config;

    // Validate required fields
    if (!config.repoPath || !config.reportsDir || !config.prompt) {
      throw new Error("Missing required fields: repoPath, reportsDir, or prompt");
    }

    // Validate repo path exists
    try {
      await access(config.repoPath, constants.F_OK);
    } catch {
      throw new Error(`Repository path does not exist: ${config.repoPath}`);
    }

    return config;
  } catch (error: any) {
    console.error(`Error loading config: ${error.message}`);
    process.exit(1);
  }
}

/**
 * Main function
 */
async function main() {
  try {
    console.log("Loading configuration...");
    const config = await loadConfig();

    console.log(`Generating report for: ${config.repoPath}`);
    const output = await generateReport({
      repoPath: config.repoPath,
      prompt: config.prompt,
    });

    const weekFileName = getWeekFileName();
    const formattedReport = formatReport(output, config.repoPath, weekFileName);

    console.log(`Saving report to: ${config.reportsDir}/${weekFileName}`);
    const filePath = await writeReport(
      resolve(process.cwd(), config.reportsDir),
      weekFileName,
      formattedReport
    );

    console.log(`Report generated successfully: ${filePath}`);
    process.exit(0);
  } catch (error: any) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}

main();
