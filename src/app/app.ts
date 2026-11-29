import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './core/layout/footer/footer';
import { Header } from './core/layout/header/header';
import { NotificationToasts } from './shared/components/notification-toasts/notification-toasts';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Footer, Header, NotificationToasts],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('lipari-bank-dashboard');
}
