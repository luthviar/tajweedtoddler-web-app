import { EventBus } from './EventBus';
import { EVENTS, SESSION_GENTLE_NUDGE_MS, SESSION_BREAK_REMINDER_MS, SESSION_STRONG_NUDGE_MS } from '../constants';

export class SessionTimer {
  private startTime: number;
  private gentleNudgeSent = false;
  private breakReminderSent = false;
  private strongNudgeSent = false;

  constructor() {
    this.startTime = Date.now();
  }

  getElapsedMs(): number {
    return Date.now() - this.startTime;
  }

  getElapsedSeconds(): number {
    return Math.floor(this.getElapsedMs() / 1000);
  }

  update(): void {
    const elapsed = this.getElapsedMs();

    if (!this.gentleNudgeSent && elapsed >= SESSION_GENTLE_NUDGE_MS) {
      this.gentleNudgeSent = true;
      EventBus.emit(EVENTS.BREAK_REMINDER, 'gentle');
    }

    if (!this.breakReminderSent && elapsed >= SESSION_BREAK_REMINDER_MS) {
      this.breakReminderSent = true;
      EventBus.emit(EVENTS.BREAK_REMINDER, 'normal');
    }

    if (!this.strongNudgeSent && elapsed >= SESSION_STRONG_NUDGE_MS) {
      this.strongNudgeSent = true;
      EventBus.emit(EVENTS.BREAK_REMINDER, 'strong');
    }
  }

  reset(): void {
    this.startTime = Date.now();
    this.gentleNudgeSent = false;
    this.breakReminderSent = false;
    this.strongNudgeSent = false;
  }
}
