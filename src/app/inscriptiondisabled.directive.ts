import { Directive, HostBinding, Input } from '@angular/core';

/** Désactive un bouton d'inscription et lui applique un style « complet ». */
@Directive({ selector: '[appInscriptiondisabled]', standalone: false })
export class InscriptiondisabledDirective {
  @Input() appInscriptiondisabled = false;

  @HostBinding('disabled')
  get disabled(): boolean {
    return this.appInscriptiondisabled;
  }

  @HostBinding('class.complet')
  get complet(): boolean {
    return this.appInscriptiondisabled;
  }
}
