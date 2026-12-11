import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Session } from '../models/session';
import { SessionService } from '../services/session.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class AdminComponent {
  nouvelle = this.emptySession();

  constructor(private readonly sessionService: SessionService) {}

  get sessions(): Session[] {
    return this.sessionService.getSessions();
  }

  ajouter(form: NgForm): void {
    if (form.invalid) {
      return;
    }
    this.sessionService.add({
      ...this.nouvelle,
      date: new Date(this.nouvelle.date)
    });
    form.resetForm(this.emptySession());
  }

  supprimer(session: Session): void {
    this.sessionService.remove(session.id);
  }

  private emptySession() {
    return { name: '', track: '', date: '', duree: 1, local: '', capacity: 10 };
  }
}
