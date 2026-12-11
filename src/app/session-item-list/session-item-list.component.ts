import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Session } from '../models/session';
import { SessionService } from '../services/session.service';

@Component({
  selector: 'app-session-item-list',
  templateUrl: './session-item-list.component.html',
  styleUrls: ['./session-item-list.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class SessionItemListComponent {
  constructor(private readonly sessionService: SessionService) {}

  get sessions(): Session[] {
    return this.sessionService.getSessions();
  }

  get totalParticipants(): number {
    return this.sessionService.getTotalParticipants();
  }
}
