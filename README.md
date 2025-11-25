# Robot Simulator

A Node.js implementation of a Robot Simulator that processes commands from a text file on a 5×5 grid.

## Overview

This simulator controls a robot on a 5×5 grid board. The robot starts in an undefined state and must be placed on the board using a valid `PLACE` command before it can execute other commands.

## Board Setup

- The board is a 5×5 grid (coordinates range from 0 to 4 for both X and Y)
- The SOUTH-WEST corner is at coordinates (0,0)
- The NORTH-EAST corner is at coordinates (4,4)

## Commands

The simulator supports the following commands:

### PLACE X,Y,F
Places the robot on the board at coordinates (X, Y) facing direction F.

- **X, Y**: Coordinates (must be 0-4)
- **F**: Facing direction (NORTH, SOUTH, EAST, or WEST)
- **Behavior**: If coordinates are outside the board boundaries, the command is ignored

### MOVE
Moves the robot one unit forward in the direction it is currently facing.

- **Behavior**: If the move would cause the robot to fall off the board, the command is ignored

### LEFT
Rotates the robot 90 degrees counter-clockwise.

### RIGHT
Rotates the robot 90 degrees clockwise.

### REPORT
Outputs the robot's current position and orientation in the format: `X,Y,F`

## Behavior Requirements

1. **Initial State**: The robot ignores all commands until a valid `PLACE` command has been executed
2. **Boundary Safety**: All boundary checks are strictly enforced - invalid moves and placements are ignored
3. **Command Format**: Each line in the command file must contain exactly one command

## Installation

This project uses Node.js with ES modules. No additional dependencies are required.

## Usage

Run the simulator with a command file:

```bash
node src/index.js <command-file.txt>
```

### Examples

```bash
# Run with the first test file
node src/index.js test-commands.txt

# Run with the second test file
node src/index.js test-commands-2.txt
```

## Example Command Files

### test-commands.txt
This file demonstrates basic robot operations:
- Placing the robot
- Moving and rotating
- Reporting position

### test-commands-2.txt
This file demonstrates:
- Commands before PLACE (ignored)
- Boundary checking (invalid placements and moves)
- Edge cases

## Expected Output

### test-commands.txt
```
0,1,NORTH
0,0,WEST
3,3,NORTH
```

### test-commands-2.txt
```
1,1,WEST
1,1,WEST
4,4,EAST
2,4,WEST
```

## Project Structure

```
nodejs-robot-game/
├── src/
│   ├── Robot.js          # Robot class with state management
│   ├── CommandParser.js  # Command parsing and execution
│   └── index.js          # Main application entry point
├── test-commands.txt     # Sample command file 1
├── test-commands-2.txt   # Sample command file 2
├── package.json          # Project configuration
└── README.md             # This file
```

## Implementation Details

- **Robot.js**: Manages the robot's position (x, y) and orientation (facing direction)
- **CommandParser.js**: Parses command lines and executes them on the robot instance
- **index.js**: Reads command files and processes each line sequentially

## Testing

The project includes two test command files that demonstrate various scenarios:
- Valid and invalid placements
- Movement and rotation
- Boundary conditions
- Commands before initial placement

## License

MIT
