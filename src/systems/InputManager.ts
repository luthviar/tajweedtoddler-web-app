import Phaser from 'phaser';
import { InputState } from '../types/game';

export class InputManager {
  private cursors: Phaser.Types.Input.Keyboard.CursorKeys | null = null;
  private wasd: { W: Phaser.Input.Keyboard.Key; A: Phaser.Input.Keyboard.Key; D: Phaser.Input.Keyboard.Key } | null = null;
  private scene: Phaser.Scene;

  // Touch control state (set by TouchControls UI)
  public touchLeft = false;
  public touchRight = false;
  public touchJump = false;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;

    if (scene.input.keyboard) {
      this.cursors = scene.input.keyboard.createCursorKeys();
      this.wasd = {
        W: scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
        A: scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
        D: scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
      };
    }
  }

  getState(): InputState {
    const kbLeft = this.cursors?.left.isDown || this.wasd?.A.isDown || false;
    const kbRight = this.cursors?.right.isDown || this.wasd?.D.isDown || false;
    const kbJump = this.cursors?.up.isDown || this.cursors?.space?.isDown || this.wasd?.W.isDown || false;

    return {
      left: kbLeft || this.touchLeft,
      right: kbRight || this.touchRight,
      jump: kbJump || this.touchJump,
    };
  }

  destroy(): void {
    this.cursors = null;
    this.wasd = null;
  }
}
