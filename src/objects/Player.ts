import Phaser from 'phaser';
import { PlayerState, InputState } from '../types/game';
import { PLAYER_SPEED, PLAYER_JUMP_VELOCITY, COYOTE_TIME_MS } from '../constants';

export class Player extends Phaser.Physics.Arcade.Sprite {
  private playerState: PlayerState = PlayerState.IDLE;
  private coyoteTimer = 0;
  private wasOnGround = false;
  private jumpPressed = false;
  private facingRight = true;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 'player');

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setScale(1.5);
    this.setBounce(0.1);
    this.setCollideWorldBounds(true);

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setSize(20, 26);
    body.setOffset(6, 6);
  }

  handleInput(input: InputState): void {
    if (this.playerState === PlayerState.CELEBRATING) return;

    const body = this.body as Phaser.Physics.Arcade.Body;
    const onGround = body.blocked.down;

    // Coyote time: allow jump briefly after leaving a ledge
    if (onGround) {
      this.coyoteTimer = COYOTE_TIME_MS;
    } else if (this.wasOnGround && !onGround) {
      // Just left the ground without jumping
    }

    if (this.coyoteTimer > 0) {
      this.coyoteTimer -= this.scene.game.loop.delta;
    }

    // Horizontal movement
    if (input.left) {
      body.setVelocityX(-PLAYER_SPEED);
      this.facingRight = false;
      this.setFlipX(true);
    } else if (input.right) {
      body.setVelocityX(PLAYER_SPEED);
      this.facingRight = true;
      this.setFlipX(false);
    } else {
      body.setVelocityX(0);
    }

    // Jump (only on rising edge, with coyote time)
    if (input.jump && !this.jumpPressed && this.coyoteTimer > 0) {
      body.setVelocityY(PLAYER_JUMP_VELOCITY);
      this.coyoteTimer = 0;
    }
    this.jumpPressed = input.jump;

    // Update state
    if (onGround) {
      if (body.velocity.x !== 0) {
        this.playerState = PlayerState.WALKING;
      } else {
        this.playerState = PlayerState.IDLE;
      }
    } else {
      if (body.velocity.y < 0) {
        this.playerState = PlayerState.JUMPING;
      } else {
        this.playerState = PlayerState.FALLING;
      }
    }

    this.wasOnGround = onGround;
  }

  getPlayerState(): PlayerState {
    return this.playerState;
  }

  celebrate(): void {
    this.playerState = PlayerState.CELEBRATING;
    (this.body as Phaser.Physics.Arcade.Body).setVelocity(0, 0);

    // Happy bounce animation
    this.scene.tweens.add({
      targets: this,
      y: this.y - 20,
      duration: 300,
      yoyo: true,
      repeat: 3,
      ease: 'Bounce.easeOut',
    });
  }
}
