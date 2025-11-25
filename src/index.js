import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { CommandParser } from './CommandParser.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Main application entry point
 * Reads a command file and executes all commands
 */
function main() {
  // Get command file path from command line arguments
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error('Usage: node src/index.js <command-file.txt>');
    console.error('Example: node src/index.js test-commands.txt');
    process.exit(1);
  }

  const commandFilePath = args[0];
  let fullPath;

  // Handle both relative and absolute paths
  if (commandFilePath.startsWith('/')) {
    fullPath = commandFilePath;
  } else {
    fullPath = join(process.cwd(), commandFilePath);
  }

  // Read and process the command file
  try {
    const fileContent = readFileSync(fullPath, 'utf-8');
    const lines = fileContent.split('\n');

    const parser = new CommandParser();

    // Process each line
    for (const line of lines) {
      const result = parser.processLine(line);
      
      // If REPORT command was executed, output the result
      if (result !== null) {
        console.log(result);
      }
    }
  } catch (error) {
    if (error.code === 'ENOENT') {
      console.error(`Error: Command file not found: ${fullPath}`);
    } else {
      console.error(`Error reading command file: ${error.message}`);
    }
    process.exit(1);
  }
}

// Run the main function
main();

