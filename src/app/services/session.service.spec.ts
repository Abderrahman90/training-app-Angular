import { SessionService } from './session.service';

describe('SessionService', () => {
  let service: SessionService;

  beforeEach(() => {
    service = new SessionService();
  });

  it('should provide sample sessions', () => {
    expect(service.getSessions().length).toBeGreaterThan(0);
  });

  it('should register a participant when seats remain', () => {
    const session = service.getSessions().find(s => !service.isFull(s))!;
    const before = session.participants;
    service.register(session.id);
    expect(session.participants).toBe(before + 1);
  });

  it('should not register a participant when the session is full', () => {
    const session = service.getSessions().find(s => service.isFull(s))!;
    const before = session.participants;
    service.register(session.id);
    expect(session.participants).toBe(before);
  });

  it('should add and remove a session', () => {
    const count = service.getSessions().length;
    const created = service.add({
      name: 'Formation Test', track: 'Angular', date: new Date('2021-01-01'),
      duree: 1, local: 'Nantes', capacity: 5
    });
    expect(created.participants).toBe(0);
    expect(service.getSessions().length).toBe(count + 1);

    service.remove(created.id);
    expect(service.getSessions().length).toBe(count);
  });

  it('should compute the total number of participants', () => {
    const expected = service.getSessions().reduce((t, s) => t + s.participants, 0);
    expect(service.getTotalParticipants()).toBe(expected);
  });
});
