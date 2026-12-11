import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { Session } from '../models/session';

@Component({
  selector: 'app-session-item',
  templateUrl: './session-item.component.html',
  styleUrls: ['./session-item.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class SessionItemComponent {
  @Input() session!: Session;
  @Output() participantsChange = new EventEmitter<{ value: number }>();

  get isFull(): boolean {
    return this.session.participants >= this.session.capacity;
  }

  get remainingSeats(): number {
    return Math.max(0, this.session.capacity - this.session.participants);
  }

  inscrire(): void {
    if (this.isFull) {
      return;
    }
    this.session.participants++;
    this.participantsChange.emit({ value: this.session.participants });
  }
}
