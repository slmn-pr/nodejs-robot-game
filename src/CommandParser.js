import { Robot } from './Robot.js';

/**
 * CommandParser class that parses and executes commands from a command file
 */
export class CommandParser {
  constructor() {
    this.robot = new Robot();
  }

  /**
   * Parses a single command line
   * @param {string} line - Command line to parse
   * @returns {Object|null} - Parsed command object or null if invalid
   */
  parseCommand(line) {
    const trimmedLine = line.trim();

    // Skip empty lines
    if (!trimmedLine) {
      return null;
    }

    // Handle PLACE command
    if (trimmedLine.startsWith('PLACE ')) {
      const args = trimmedLine.substring(6).trim();
      const parts = args.split(',');

      if (parts.length !== 3) {
        return null;
      }

      const x = parseInt(parts[0], 10);
      const y = parseInt(parts[1], 10);
      const facing = parts[2].trim();

      // Validate that x and y are valid numbers
      if (isNaN(x) || isNaN(y)) {
        return null;
      }

      return {
        type: 'PLACE',
        x: x,
        y: y,
        facing: facing
      };
    }

    // Handle simple commands
    const commandMap = {
      'MOVE': 'MOVE',
      'LEFT': 'LEFT',
      'RIGHT': 'RIGHT',
      'REPORT': 'REPORT'
    };

    if (commandMap[trimmedLine]) {
      return {
        type: commandMap[trimmedLine]
      };
    }

    return null;
  }

  /**
   * Executes a parsed command
   * @param {Object} command - Parsed command object
   * @returns {string|null} - Returns report output if REPORT command, null otherwise
   */
  executeCommand(command) {
    if (!command) {
      return null;
    }

    // Ignore all commands until a valid PLACE has been executed
    if (!this.robot.getIsPlaced() && command.type !== 'PLACE') {
      return null;
    }

    switch (command.type) {
      case 'PLACE':
        this.robot.place(command.x, command.y, command.facing);
        return null;

      case 'MOVE':
        this.robot.move();
        return null;

      case 'LEFT':
        this.robot.left();
        return null;

      case 'RIGHT':
        this.robot.right();
        return null;

      case 'REPORT':
        return this.robot.report();

      default:
        return null;
    }
  }

  /**
   * Processes a command line (parse and execute)
   * @param {string} line - Command line to process
   * @returns {string|null} - Returns report output if REPORT command, null otherwise
   */
  processLine(line) {
    const command = this.parseCommand(line);
    return this.executeCommand(command);
  }

  /**
   * Gets the robot instance
   * @returns {Robot}
   */
  getRobot() {
    return this.robot;
  }
}

