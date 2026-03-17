class RobotFSM {
  constructor() {
    this.state = 'Idle';
    this.energy = 100;
    this.taskQueue = [];
  }

  update() {
    switch (this.state) {
      case 'Idle':
        if (this.energy < 20) this.state = 'Charge';
        else if (this.taskQueue.length > 0) this.state = 'Move';
        break;
      case 'Move':
        if (this.energy < 20) this.state = 'Charge';
        else if (this.atTarget()) this.state = this.nextAction();
        else if (this.pathBlocked()) this.state = 'Idle';
        break;
      case 'Pick':
        if (this.energy < 20) this.state = 'Charge';
        else if (this.objectPresent()) this.state = 'Carry';
        else this.state = 'Idle';
        break;
      case 'Carry':
        if (this.energy < 20) this.state = 'Charge';
        else if (this.atDestination()) this.state = 'Drop';
        break;
      case 'Drop':
        if (this.energy < 20) this.state = 'Charge';
        else if (this.dropSuccess()) this.state = 'Idle';
        else this.state = 'Idle';
        break;
      case 'Charge':
        if (this.energy >= 100) this.state = 'Idle';
        break;
    }
  }
}