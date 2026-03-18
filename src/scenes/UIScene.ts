import Phaser from 'phaser';
import { SCENE_KEYS, GAME_WIDTH, GAME_HEIGHT, COLORS, FONTS, EVENTS } from '../constants';
import { EventBus } from '../systems/EventBus';
import { InputManager } from '../systems/InputManager';

export class UIScene extends Phaser.Scene {
  private starCount = 0;
  private letterCount = 0;
  private totalLetters = 0;
  private starText!: Phaser.GameObjects.Text;
  private letterText!: Phaser.GameObjects.Text;

  constructor() {
    super(SCENE_KEYS.UI);
  }

  init(data: { worldId?: number; zoneId?: number; totalLetters?: number }): void {
    this.starCount = 0;
    this.letterCount = 0;
    this.totalLetters = data.totalLetters ?? 0;
  }

  create(): void {
    // Star counter (top right)
    this.add.image(GAME_WIDTH - 80, 30, 'star').setScale(1.2);
    this.starText = this.add.text(GAME_WIDTH - 55, 30, '0', {
      fontFamily: FONTS.UI,
      fontSize: '24px',
      fontStyle: 'bold',
      color: '#FFD700',
    }).setOrigin(0, 0.5);

    // Letter counter (top right, below stars)
    this.letterText = this.add.text(GAME_WIDTH - 80, 60, `Letters: 0/${this.totalLetters}`, {
      fontFamily: FONTS.UI,
      fontSize: '16px',
      color: '#FFFFFF',
    }).setOrigin(0, 0.5);

    // Pause button (top left)
    const pauseBtn = this.add.text(30, 30, '\u23F8', {
      fontSize: '32px',
      color: '#FFFFFF',
    }).setInteractive({ useHandCursor: true });

    pauseBtn.on('pointerdown', () => {
      EventBus.emit(EVENTS.PAUSE_TOGGLE);
      this.scene.launch(SCENE_KEYS.PAUSE, {
        worldId: 1, zoneId: 1,
      });
      this.scene.pause(SCENE_KEYS.GAME);
    });

    // Touch controls (only on touch devices)
    if (this.sys.game.device.input.touch) {
      this.createTouchControls();
    }

    // Listen for game events
    EventBus.on(EVENTS.STAR_COLLECTED, this.onStarCollected, this);
    EventBus.on(EVENTS.LETTER_COLLECTED, this.onLetterCollected, this);
  }

  private createTouchControls(): void {
    const btnSize = 56;
    const margin = 20;
    const bottomY = GAME_HEIGHT - margin - btnSize / 2;

    // Get the game scene's input manager
    const gameScene = this.scene.get(SCENE_KEYS.GAME);

    // Left button
    const leftBtn = this.add.image(margin + btnSize / 2, bottomY, 'touch_btn')
      .setScale(btnSize / 64)
      .setAlpha(0.5)
      .setInteractive();

    this.add.image(margin + btnSize / 2, bottomY, 'arrow_left')
      .setScale(0.8)
      .setAlpha(0.7);

    leftBtn.on('pointerdown', () => {
      const im = (gameScene as any).inputManager as InputManager | undefined;
      if (im) im.touchLeft = true;
    });
    leftBtn.on('pointerup', () => {
      const im = (gameScene as any).inputManager as InputManager | undefined;
      if (im) im.touchLeft = false;
    });
    leftBtn.on('pointerout', () => {
      const im = (gameScene as any).inputManager as InputManager | undefined;
      if (im) im.touchLeft = false;
    });

    // Right button
    const rightBtn = this.add.image(margin + btnSize * 1.8, bottomY, 'touch_btn')
      .setScale(btnSize / 64)
      .setAlpha(0.5)
      .setInteractive();

    this.add.image(margin + btnSize * 1.8, bottomY, 'arrow_right')
      .setScale(0.8)
      .setAlpha(0.7);

    rightBtn.on('pointerdown', () => {
      const im = (gameScene as any).inputManager as InputManager | undefined;
      if (im) im.touchRight = true;
    });
    rightBtn.on('pointerup', () => {
      const im = (gameScene as any).inputManager as InputManager | undefined;
      if (im) im.touchRight = false;
    });
    rightBtn.on('pointerout', () => {
      const im = (gameScene as any).inputManager as InputManager | undefined;
      if (im) im.touchRight = false;
    });

    // Jump button (right side)
    const jumpBtn = this.add.image(GAME_WIDTH - margin - btnSize / 2, bottomY, 'touch_btn')
      .setScale((btnSize * 1.2) / 64)
      .setAlpha(0.5)
      .setInteractive();

    this.add.image(GAME_WIDTH - margin - btnSize / 2, bottomY, 'arrow_up')
      .setScale(1)
      .setAlpha(0.7);

    jumpBtn.on('pointerdown', () => {
      const im = (gameScene as any).inputManager as InputManager | undefined;
      if (im) im.touchJump = true;
    });
    jumpBtn.on('pointerup', () => {
      const im = (gameScene as any).inputManager as InputManager | undefined;
      if (im) im.touchJump = false;
    });
    jumpBtn.on('pointerout', () => {
      const im = (gameScene as any).inputManager as InputManager | undefined;
      if (im) im.touchJump = false;
    });
  }

  private onStarCollected(): void {
    this.starCount++;
    this.starText.setText(`${this.starCount}`);

    // Pop animation on counter
    this.tweens.add({
      targets: this.starText,
      scaleX: 1.4, scaleY: 1.4,
      duration: 150,
      yoyo: true,
    });
  }

  private onLetterCollected(): void {
    this.letterCount++;
    this.letterText.setText(`Letters: ${this.letterCount}/${this.totalLetters}`);

    this.tweens.add({
      targets: this.letterText,
      scaleX: 1.2, scaleY: 1.2,
      duration: 150,
      yoyo: true,
    });
  }

  shutdown(): void {
    EventBus.off(EVENTS.STAR_COLLECTED, this.onStarCollected, this);
    EventBus.off(EVENTS.LETTER_COLLECTED, this.onLetterCollected, this);
  }
}
