import Phaser from 'phaser';
import { EventBus } from '../systems/EventBus';
import { EVENTS, COLORS } from '../constants';

export class StarReward extends Phaser.Physics.Arcade.Sprite {
  private collected = false;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 'star');

    scene.add.existing(this);
    scene.physics.add.existing(this, true); // static

    // Spinning/floating effect
    scene.tweens.add({
      targets: this,
      y: y - 6,
      angle: 360,
      duration: 2000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
  }

  collect(): void {
    if (this.collected) return;
    this.collected = true;

    // Scale up and fade
    this.scene.tweens.add({
      targets: this,
      scaleX: 3,
      scaleY: 3,
      alpha: 0,
      duration: 400,
      ease: 'Back.easeIn',
      onComplete: () => this.destroy(),
    });

    // Sparkle particles
    this.scene.add.particles(this.x, this.y, 'particle', {
      speed: { min: 20, max: 80 },
      scale: { start: 1, end: 0 },
      lifespan: 500,
      quantity: 8,
      maxParticles: 8,
      tint: [COLORS.GOLD_STAR],
    });

    EventBus.emit(EVENTS.STAR_COLLECTED);
  }

  isCollected(): boolean {
    return this.collected;
  }
}
