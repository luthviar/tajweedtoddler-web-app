import Phaser from 'phaser';
import { FONTS } from '../constants';

export class NPC extends Phaser.GameObjects.Sprite {
  private speechBubble: Phaser.GameObjects.Container | null = null;
  private dialogText: string;
  private playerNearby = false;
  private hasSpoken = false;
  private triggerDistance = 80;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    npcId: string,
    dialog: string,
  ) {
    super(scene, x, y, `npc_${npcId}`);
    this.dialogText = dialog;

    scene.add.existing(this);
    this.setScale(1.5);

    // Idle bounce animation
    scene.tweens.add({
      targets: this,
      y: y - 4,
      duration: 1200,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
  }

  checkProximity(playerX: number, playerY: number): void {
    const dist = Phaser.Math.Distance.Between(this.x, this.y, playerX, playerY);

    if (dist < this.triggerDistance && !this.playerNearby) {
      this.playerNearby = true;
      this.showSpeechBubble();
    } else if (dist >= this.triggerDistance * 1.5 && this.playerNearby) {
      this.playerNearby = false;
      this.hideSpeechBubble();
    }

    // Keep speech bubble anchored above the NPC as it bounces
    if (this.speechBubble) {
      this.speechBubble.setPosition(this.x, this.y - 60);
    }
  }

  private showSpeechBubble(): void {
    if (this.speechBubble) return;

    const bubbleWidth = Math.min(250, this.dialogText.length * 8 + 40);
    const bubblePadding = 12;

    // Create speech bubble container
    this.speechBubble = this.scene.add.container(this.x, this.y - 60);

    // Background
    const bg = this.scene.add.graphics();
    bg.fillStyle(0xFFFFFF, 0.95);
    bg.fillRoundedRect(-bubbleWidth / 2, -40, bubbleWidth, 50, 10);
    // Tail triangle
    bg.fillTriangle(-5, 10, 5, 10, 0, 20);

    // Text
    const text = this.scene.add.text(0, -15, this.dialogText, {
      fontFamily: FONTS.UI,
      fontSize: '14px',
      color: '#333333',
      wordWrap: { width: bubbleWidth - bubblePadding * 2 },
      align: 'center',
    }).setOrigin(0.5);

    this.speechBubble.add([bg, text]);

    // Fade in
    this.speechBubble.setAlpha(0);
    this.scene.tweens.add({
      targets: this.speechBubble,
      alpha: 1,
      duration: 200,
    });

    this.hasSpoken = true;
  }

  private hideSpeechBubble(): void {
    if (!this.speechBubble) return;

    this.scene.tweens.add({
      targets: this.speechBubble,
      alpha: 0,
      duration: 200,
      onComplete: () => {
        this.speechBubble?.destroy();
        this.speechBubble = null;
      },
    });
  }

  destroy(fromScene?: boolean): void {
    this.speechBubble?.destroy();
    super.destroy(fromScene);
  }
}
