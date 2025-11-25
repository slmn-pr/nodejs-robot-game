/**
 * Robot class that manages the robot's position and orientation on a 5x5 grid
 */
export class Robot {
  constructor() {
    this.x = null;
    this.y = null;
    this.facing = null;
    this.isPlaced = false;
    this.boardSize = 5; // 5x5 grid (0-4 for both X and Y)
  }

  /**
   * Places the robot on the board at coordinates (X, Y) facing direction F
   * @param {number} x - X coordinate (0-4)
   * @param {number} y - Y coordinate (0-4)
   * @param {string} facing - Direction (NORTH, SOUTH, EAST, WEST)
   * @returns {boolean} - Returns true if placement was successful, false otherwise
   */
  place(x, y, facing) {
    // Validate coordinates are within board boundaries
    if (x < 0 || x >= this.boardSize || y < 0 || y >= this.boardSize) {
      return false;
    }

    // Validate facing direction
    const validDirections = ['NORTH', 'SOUTH', 'EAST', 'WEST'];
    if (!validDirections.includes(facing)) {
      return false;
    }

    this.x = x;
    this.y = y;
    this.facing = facing;
    this.isPlaced = true;
    return true;
  }

  /**
   * Moves the robot one unit forward in the direction it is currently facing
   * @returns {boolean} - Returns true if move was successful, false if it would go off board
   */
  move() {
    if (!this.isPlaced) {
      return false;
    }

    let newX = this.x;
    let newY = this.y;

    // Calculate new position based on current facing direction
    switch (this.facing) {
      case 'NORTH':
        newY += 1;
        break;
      case 'SOUTH':
        newY -= 1;
        break;
      case 'EAST':
        newX += 1;
        break;
      case 'WEST':
        newX -= 1;
        break;
    }

    // Check if new position is within board boundaries
    if (newX < 0 || newX >= this.boardSize || newY < 0 || newY >= this.boardSize) {
      return false;
    }

    // Update position
    this.x = newX;
    this.y = newY;
    return true;
  }

  /**
   * Rotates the robot 90 degrees counter-clockwise
   */
  left() {
    if (!this.isPlaced) {
      return false;
    }

    const rotations = {
      'NORTH': 'WEST',
      'WEST': 'SOUTH',
      'SOUTH': 'EAST',
      'EAST': 'NORTH'
    };

    this.facing = rotations[this.facing];
    return true;
  }

  /**
   * Rotates the robot 90 degrees clockwise
   */
  right() {
    if (!this.isPlaced) {
      return false;
    }

    const rotations = {
      'NORTH': 'EAST',
      'EAST': 'SOUTH',
      'SOUTH': 'WEST',
      'WEST': 'NORTH'
    };

    this.facing = rotations[this.facing];
    return true;
  }

  /**
   * Returns the robot's current position and orientation
   * @returns {string|null} - Returns "X,Y,F" format or null if not placed
   */
  report() {
    if (!this.isPlaced) {
      return null;
    }

    return `${this.x},${this.y},${this.facing}`;
  }

  /**
   * Checks if the robot has been placed on the board
   * @returns {boolean}
   */
  getIsPlaced() {
    return this.isPlaced;
  }
}

