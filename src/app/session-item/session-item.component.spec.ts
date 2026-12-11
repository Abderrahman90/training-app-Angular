import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InscriptiondisabledDirective } from '../inscriptiondisabled.directive';
import { Session } from '../models/session';
import { SessionItemComponent } from './session-item.component';

describe('SessionItemComponent', () => {
  let fixture: ComponentFixture<SessionItemComponent>;
  let component: SessionItemComponent;

  const createSession = (participants: number, capacity: number): Session => ({
    id: 1, name: 'Formation Web', track: 'MEAN Stack', date: new Date('2020-05-14'),
    duree: 3, local: 'Lyon', participants, capacity
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SessionItemComponent, InscriptiondisabledDirective]
    }).compileComponents();
    fixture = TestBed.createComponent(SessionItemComponent);
    component = fixture.componentInstance;
  });

  it('should display the session details', () => {
    component.session = createSession(2, 10);
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).textContent;
    expect(text).toContain('Formation Web');
    expect(text).toContain('Lyon');
    expect(text).toContain('14/05/2020');
    expect(text).toContain('2 / 10');
  });

  it('should register and emit the new participant count', () => {
    component.session = createSession(2, 10);
    fixture.detectChanges();
    const emitted: number[] = [];
    component.participantsChange.subscribe(e => emitted.push(e.value));

    (fixture.nativeElement as HTMLElement).querySelector('button')!.click();

    expect(component.session.participants).toBe(3);
    expect(emitted).toEqual([3]);
  });

  it('should disable the button when the session is full', () => {
    component.session = createSession(10, 10);
    fixture.detectChanges();
    const button = (fixture.nativeElement as HTMLElement).querySelector('button')!;
    expect(button.disabled).toBe(true);
    expect(button.classList).toContain('complet');
    expect(button.textContent).toContain('Complet');
  });
});
