import Phaser from 'phaser';
import { getLetterById } from '../data/letters';
import { EventBus } from '../systems/EventBus';
import { EVENTS, FONTS, COLORS } from '../constants';

export class LetterCollectible extends Phaser.Physics.Arcade.Sprite {
  public letterId: string;
  private collected = false;
  private letterText: Phaser.GameObjects.Text;
  private glowSprite: Phaser.GameObjects.Image;
  private floatTween: Phaser.Tweens.Tween;

  constructor(scene: Phaser.Scene, x: number, y: number, letterId: string) {
    super(scene, x, y, 'letter_glow');
    this.letterId = letterId;

    scene.add.existing(this);
    scene.physics.add.existing(this, true); // static body

    const body = this.body as Phaser.Physics.Arcade.StaticBody;
    body.setCircle(24);

    // Glow background
    this.glowSprite = scene.add.image(x, y, 'letter_glow').setAlpha(0.6);

    // Arabic letter text on top
    const letter = getLetterById(letterId);
    this.letterText = scene.add.text(x, y, letter?.character ?? '?', {
      fontFamily: FONTS.ARABIC,
      fontSize: '36px',
      fontStyle: 'bold',
      color: letter?.color ?? '#FFFFFF',
    }).setOrigin(0.5);

    // Floating animation — only move the visual elements, not `this` (which has the static physics body)
    this.floatTween = scene.tweens.add({
      targets: [this.letterText, this.glowSprite],
      y: y - 8,
      duration: 1500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    // Glow pulse
    scene.tweens.add({
      targets: this.glowSprite,
      alpha: 0.3,
      duration: 1000,
      yoyo: true,
      repeat: -1,
    });

    // Make the glow sprite invisible (it's just for visual effect, the physics body is on this sprite)
    this.setAlpha(0);
  }

  collect(): void {
    if (this.collected) return;
    this.collected = true;

    const letter = getLetterById(this.letterId);

    // Stop floating
    this.floatTween.stop();

    // Scale up and fade out animation
    this.scene.tweens.add({
      targets: [this.letterText, this.glowSprite],
      scaleX: 2.5,
      scaleY: 2.5,
      alpha: 0,
      duration: 600,
      ease: 'Back.easeIn',
      onComplete: () => {
        this.letterText.destroy();
        this.glowSprite.destroy();
        this.destroy();
      },
    });

    // Show large letter display in the center briefly
    this.showLetterDisplay(letter?.character ?? '?', letter?.color ?? '#FFD700', letter?.name ?? '');

    // Emit collection event
    EventBus.emit(EVENTS.LETTER_COLLECTED, this.letterId);
  }

  private showLetterDisplay(character: string, color: string, name: string): void {
    // Capture scene reference now — this.destroy() (called at 600ms) will set this.scene to undefined,
    // but the delayedCall fires at 1500ms and still needs a valid scene reference.
    const scene = this.scene;
    const cx = scene.cameras.main.centerX;
    const cy = scene.cameras.main.centerY;

    // Large letter in center of screen (fixed to camera)
    const bg = scene.add.graphics()
      .setScrollFactor(0)
      .setDepth(100);
    bg.fillStyle(0x000000, 0.4);
    bg.fillRoundedRect(cx - 80, cy - 100, 160, 180, 20);

    const bigLetter = scene.add.text(cx, cy - 30, character, {
      fontFamily: FONTS.ARABIC,
      fontSize: '80px',
      fontStyle: 'bold',
      color: color,
    }).setOrigin(0.5).setScrollFactor(0).setDepth(101);

    const nameText = scene.add.text(cx, cy + 50, name, {
      fontFamily: FONTS.UI,
      fontSize: '24px',
      fontStyle: 'bold',
      color: '#FFFFFF',
    }).setOrigin(0.5).setScrollFactor(0).setDepth(101);

    // Particle celebration
    const particles = scene.add.particles(cx, cy, 'particle', {
      speed: { min: 50, max: 150 },
      scale: { start: 1, end: 0 },
      lifespan: 800,
      quantity: 1,
      frequency: 50,
      tint: [COLORS.GOLD_STAR, COLORS.CELEBRATION_PINK, COLORS.GARDEN_GREEN],
    }).setScrollFactor(0).setDepth(102);

    // Auto-dismiss after 1.5 seconds
    scene.time.delayedCall(1500, () => {
      scene.tweens.add({
        targets: [bg, bigLetter, nameText],
        alpha: 0,
        duration: 300,
        onComplete: () => {
          bg.destroy();
          bigLetter.destroy();
          nameText.destroy();
          particles.destroy();
        },
      });
    });
  }

  isCollected(): boolean {
    return this.collected;
  }
}
