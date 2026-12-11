import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminRoutingModule } from './admin-routing.module';
import { AdminComponent } from './admin.component';

/** Espace d'administration, chargé à la demande sur /admin. */
@NgModule({
  declarations: [AdminComponent],
  imports: [CommonModule, FormsModule, AdminRoutingModule]
})
export class AdminModule {}
