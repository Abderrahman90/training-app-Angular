// TODO: stub — the original file was never committed to the repository; replace with the real implementation.
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({ selector: 'app-session-item', template: '', standalone: false })
export class SessionItemComponent {
  @Input() session: any;
  @Output() participantsChange = new EventEmitter<{ value: number }>();
}
