import Phaser from 'phaser';
import { EventBus } from '../systems/EventBus';
import { EVENTS, FONTS, COLORS } from '../constants';
import { getLetterById } from '../data/letters';

export class LetterGate extends Phaser.Physics.Arcade.Sprite {
  private requiredLetterId: string;
  private isOpen = false;
  private hintText: Phaser.GameObjects.Text;

  constructor(scene: Phaser.Scene, x: number, y: number, requiredLetterId: string) {
    super(scene, x, y, 'gate');
    this.requiredLetterId = requiredLetterId;

    scene.add.existing(this);
    scene.physics.add.existing(this, true); // static body

    this.setOrigin(0.5, 1);

    // Show the required letter above the gate as a hint
    const letter = getLetterById(requiredLetterId);
    this.hintText = scene.add.text(x, y - 80, letter?.character ?? '?', {
      fontFamily: FONTS.ARABIC,
      fontSize: '32px',
      fontStyle: 'bold',
      color: '#FFD700',
    }).setOrigin(0.5);

    // Hint text floats
    scene.tweens.add({
      targets: this.hintText,
      y: y - 88,
      duration: 1200,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    // Question mark below letter
    scene.add.text(x, y - 50, '?', {
      fontFamily: FONTS.UI,
      fontSize: '20px',
      fontStyle: 'bold',
      color: '#FFFFFF',
    }).setOrigin(0.5);

    // Listen for letter collection
    EventBus.on(EVENTS.LETTER_COLLECTED, this.onLetterCollected, this);
  }

  private onLetterCollected(letterId: string): void {
    if (letterId === this.requiredLetterId && !this.isOpen) {
      this.open();
    }
  }

  private open(): void {
    this.isOpen = true;

    // Disable physics body so player can pass through
    (this.body as Phaser.Physics.Arcade.StaticBody).enable = false;

    // Gate opening animation - slide up and fade
    this.scene.tweens.add({
      targets: this,
      y: this.y - 80,
      alpha: 0,
      duration: 500,
      ease: 'Back.easeIn',
      onComplete: () => this.destroy(),
    });

    // Remove hint text
    this.scene.tweens.add({
      targets: this.hintText,
      alpha: 0,
      duration: 300,
      onComplete: () => this.hintText.destroy(),
    });

    // Celebration particles at gate position
    this.scene.add.particles(this.x, this.y - 32, 'particle', {
      speed: { min: 30, max: 100 },
      scale: { start: 1.5, end: 0 },
      lifespan: 600,
      quantity: 15,
      maxParticles: 15,
      tint: [COLORS.GOLD_STAR, COLORS.GARDEN_GREEN],
    });

    EventBus.emit(EVENTS.GATE_UNLOCKED, this.requiredLetterId);
  }

  destroy(fromScene?: boolean): void {
    EventBus.off(EVENTS.LETTER_COLLECTED, this.onLetterCollected, this);
    super.destroy(fromScene);
  }
}
