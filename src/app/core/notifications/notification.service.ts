import { inject, Injectable, signal } from '@angular/core';
import { NOTIFICATION_TOKEN } from './notification.config';

export type NotificationType = 'success' | 'error' | 'warning';

export interface Notification {
  id: number;
  type: NotificationType;
  message: string;
}

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private readonly config = inject(NOTIFICATION_TOKEN);
  private nextId = 1;

  private readonly _visible = signal<Notification[]>([]);
  readonly visible = this._visible.asReadonly();

  readonly position = this.config.position;
  readonly duration = this.config.duration;

  success(message: string): void {
    this.show('success', message);
  }

  error(message: string): void {
    this.show('error', message);
  }

  warning(message: string): void {
    this.show('warning', message);
  }

  dismiss(id: number): void {
    this._visible.update(list => list.filter(n => n.id !== id));
  }

  private show(type: NotificationType, message: string): void {
    const id = this.nextId++;
    this._visible.update(list => [...list, { id, type, message }].slice(-this.config.maxVisible));
    setTimeout(() => this.dismiss(id), this.config.duration);
  }
}
