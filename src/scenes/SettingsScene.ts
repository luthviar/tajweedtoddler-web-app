import Phaser from 'phaser';
import { SCENE_KEYS, GAME_WIDTH, GAME_HEIGHT, COLORS, FONTS } from '../constants';
import { SaveManager } from '../systems/SaveManager';

export class SettingsScene extends Phaser.Scene {
  constructor() {
    super(SCENE_KEYS.SETTINGS);
  }

  create(): void {
    this.cameras.main.setBackgroundColor(COLORS.SKY_BLUE);

    // Title
    this.add.text(GAME_WIDTH / 2, 60, 'Settings', {
      fontFamily: FONTS.UI,
      fontSize: '36px',
      fontStyle: 'bold',
      color: '#2E7D32',
    }).setOrigin(0.5);

    // Back button
    const backBtn = this.add.text(40, 40, '\u2190 Back', {
      fontFamily: FONTS.UI,
      fontSize: '22px',
      color: '#555555',
    }).setInteractive({ useHandCursor: true });

    backBtn.on('pointerdown', () => this.scene.start(SCENE_KEYS.MENU));

    const settings = SaveManager.getSettings();

    // Volume sliders
    const sliderY = 180;
    const sliderSpacing = 100;

    this.createVolumeSlider('Music', settings.musicVolume, sliderY, (v) => {
      SaveManager.updateSettings({ musicVolume: v });
    });

    this.createVolumeSlider('Sound Effects', settings.sfxVolume, sliderY + sliderSpacing, (v) => {
      SaveManager.updateSettings({ sfxVolume: v });
    });

    this.createVolumeSlider('Voice', settings.voiceVolume, sliderY + sliderSpacing * 2, (v) => {
      SaveManager.updateSettings({ voiceVolume: v });
    });
  }

  private createVolumeSlider(
    label: string,
    initialValue: number,
    y: number,
    onChange: (value: number) => void,
  ): void {
    const cx = GAME_WIDTH / 2;
    const sliderWidth = 300;
    const sliderLeft = cx - sliderWidth / 2;

    // Label
    this.add.text(cx, y - 25, label, {
      fontFamily: FONTS.UI,
      fontSize: '20px',
      fontStyle: 'bold',
      color: '#333333',
    }).setOrigin(0.5);

    // Track
    const track = this.add.graphics();
    track.fillStyle(0xBDBDBD, 1);
    track.fillRoundedRect(sliderLeft, y, sliderWidth, 8, 4);

    // Fill
    const fill = this.add.graphics();
    const updateFill = (value: number) => {
      fill.clear();
      fill.fillStyle(COLORS.GARDEN_GREEN, 1);
      fill.fillRoundedRect(sliderLeft, y, sliderWidth * value, 8, 4);
    };
    updateFill(initialValue);

    // Thumb
    const thumbX = sliderLeft + sliderWidth * initialValue;
    const thumb = this.add.graphics();
    thumb.fillStyle(0xFFFFFF, 1);
    thumb.fillCircle(0, 0, 14);
    thumb.lineStyle(2, COLORS.GARDEN_GREEN, 1);
    thumb.strokeCircle(0, 0, 14);
    thumb.setPosition(thumbX, y + 4);

    // Value text
    const valueText = this.add.text(cx + sliderWidth / 2 + 40, y, `${Math.round(initialValue * 100)}%`, {
      fontFamily: FONTS.UI,
      fontSize: '16px',
      color: '#555555',
    }).setOrigin(0, 0.5);

    // Make interactive
    const hitZone = this.add.zone(cx, y + 4, sliderWidth + 40, 40).setInteractive({ useHandCursor: true });

    hitZone.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      this.updateSlider(pointer, sliderLeft, sliderWidth, thumb, fill, valueText, updateFill, onChange);
    });

    hitZone.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (pointer.isDown) {
        this.updateSlider(pointer, sliderLeft, sliderWidth, thumb, fill, valueText, updateFill, onChange);
      }
    });
  }

  private updateSlider(
    pointer: Phaser.Input.Pointer,
    left: number,
    width: number,
    thumb: Phaser.GameObjects.Graphics,
    _fill: Phaser.GameObjects.Graphics,
    valueText: Phaser.GameObjects.Text,
    updateFill: (v: number) => void,
    onChange: (v: number) => void,
  ): void {
    const value = Phaser.Math.Clamp((pointer.x - left) / width, 0, 1);
    thumb.setPosition(left + width * value, thumb.y);
    updateFill(value);
    valueText.setText(`${Math.round(value * 100)}%`);
    onChange(value);
  }
}
