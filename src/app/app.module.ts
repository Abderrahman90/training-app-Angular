import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppComponent } from './app.component';
import { SessionItemComponent } from './session-item/session-item.component';
import { SessionItemListComponent } from './session-item-list/session-item-list.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// import { InscriptiondisabledDirective } from './inscriptiondisabled.directive';
import { RouterModule, Routes } from '@angular/router';
import { PageNotFoundComponent } from './page-not-found/pagenot-found.component';

const appRoutes: Routes = [
  {
    path: 'list',
    component: SessionItemListComponent
  },
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule)
  },
  { path: '', redirectTo: '/list', pathMatch: 'full' },
  { path: '**', component: PageNotFoundComponent }
];
@NgModule({
  declarations: [
    AppComponent,
    SessionItemComponent,
    SessionItemListComponent,
    // InscriptiondisabledDirective
  ],
  imports: [
    // BrowserModule
    CommonModule,
    FormsModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
