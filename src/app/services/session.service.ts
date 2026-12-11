import { Injectable } from '@angular/core';
import { Session } from '../models/session';

@Injectable({ providedIn: 'root' })
export class SessionService {
  private sessions: Session[] = [
    { id: 1, name: 'Formation Web', track: 'MEAN Stack', date: new Date('2020-05-14'), duree: 3, local: 'Lyon', participants: 0, capacity: 20 },
    { id: 2, name: 'Formation Mobile', track: 'Ionic', date: new Date('2020-06-02'), duree: 5, local: 'Paris', participants: 12, capacity: 15 },
    { id: 3, name: 'Formation Cloud', track: 'Azure', date: new Date('2020-06-22'), duree: 2, local: 'Lille', participants: 10, capacity: 10 }
  ];

  getSessions(): Session[] {
    return this.sessions;
  }

  getTotalParticipants(): number {
    return this.sessions.reduce((total, s) => total + s.participants, 0);
  }

  isFull(session: Session): boolean {
    return session.participants >= session.capacity;
  }

  register(id: number): Session | undefined {
    const session = this.sessions.find(s => s.id === id);
    if (session && !this.isFull(session)) {
      session.participants++;
    }
    return session;
  }

  add(session: Omit<Session, 'id' | 'participants'>): Session {
    const id = Math.max(0, ...this.sessions.map(s => s.id)) + 1;
    const created: Session = { ...session, id, participants: 0 };
    this.sessions.push(created);
    return created;
  }

  remove(id: number): void {
    this.sessions = this.sessions.filter(s => s.id !== id);
  }
}
