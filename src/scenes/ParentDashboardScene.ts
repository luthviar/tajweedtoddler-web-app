import Phaser from 'phaser';
import { SCENE_KEYS, GAME_WIDTH, GAME_HEIGHT, COLORS, FONTS } from '../constants';
import { SaveManager } from '../systems/SaveManager';
import { ProgressionManager } from '../systems/ProgressionManager';

export class ParentDashboardScene extends Phaser.Scene {
  constructor() {
    super(SCENE_KEYS.PARENT_DASHBOARD);
  }

  create(): void {
    this.cameras.main.setBackgroundColor(0xFAFAFA);

    // Title
    this.add.text(GAME_WIDTH / 2, 40, 'Parent Dashboard', {
      fontFamily: FONTS.UI,
      fontSize: '32px',
      fontStyle: 'bold',
      color: '#333333',
    }).setOrigin(0.5);

    // Back button
    const backBtn = this.add.text(40, 40, '\u2190 Back', {
      fontFamily: FONTS.UI,
      fontSize: '22px',
      color: '#555555',
    }).setInteractive({ useHandCursor: true });

    backBtn.on('pointerdown', () => this.scene.start(SCENE_KEYS.MENU));

    const data = SaveManager.getData();
    const progress = data.progress;

    let y = 100;
    const leftCol = 100;
    const rightCol = GAME_WIDTH / 2 + 50;

    // Stats
    this.addStat(leftCol, y, 'Total Stars', `${ProgressionManager.getTotalStars()}`);
    this.addStat(rightCol, y, 'Letters Learned', `${ProgressionManager.getTotalLetters()} / 29`);
    y += 60;

    this.addStat(leftCol, y, 'Zones Visited', `${progress.visitedZones.length}`);
    this.addStat(rightCol, y, 'Worlds Completed', `${progress.completedWorlds.length}`);
    y += 60;

    // Session history
    this.add.text(leftCol, y, 'Recent Sessions', {
      fontFamily: FONTS.UI,
      fontSize: '20px',
      fontStyle: 'bold',
      color: '#333333',
    });
    y += 35;

    const recentSessions = data.sessions.slice(-5).reverse();
    if (recentSessions.length === 0) {
      this.add.text(leftCol, y, 'No sessions yet. Start playing!', {
        fontFamily: FONTS.UI,
        fontSize: '16px',
        color: '#777777',
      });
    } else {
      recentSessions.forEach(session => {
        const date = new Date(session.date).toLocaleDateString();
        const minutes = Math.floor(session.durationSeconds / 60);
        const text = `${date} - ${minutes} min - ${session.zonesVisited.length} zones`;

        this.add.text(leftCol, y, text, {
          fontFamily: FONTS.UI,
          fontSize: '14px',
          color: '#555555',
        });
        y += 24;
      });
    }

    // Encouragement
    y += 20;
    this.add.text(GAME_WIDTH / 2, y, 'Tip: Short daily sessions (5-10 min) are better than long sporadic ones!', {
      fontFamily: FONTS.UI,
      fontSize: '14px',
      fontStyle: 'italic',
      color: '#4CAF50',
      wordWrap: { width: GAME_WIDTH - 200 },
      align: 'center',
    }).setOrigin(0.5, 0);
  }

  private addStat(x: number, y: number, label: string, value: string): void {
    const bg = this.add.graphics();
    bg.fillStyle(0xE8F5E9, 1);
    bg.fillRoundedRect(x - 10, y - 10, 220, 50, 8);

    this.add.text(x, y, label, {
      fontFamily: FONTS.UI,
      fontSize: '14px',
      color: '#777777',
    });

    this.add.text(x, y + 20, value, {
      fontFamily: FONTS.UI,
      fontSize: '22px',
      fontStyle: 'bold',
      color: '#2E7D32',
    });
  }
}
