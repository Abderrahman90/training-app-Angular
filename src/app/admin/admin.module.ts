// TODO: stub — the original file was never committed to the repository; replace with the real implementation.
// main.ts bootstraps this module, so it currently wraps AppModule to keep the app running.
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppModule } from '../app.module';
import { AppComponent } from '../app.component';

@NgModule({ imports: [BrowserModule, AppModule], bootstrap: [AppComponent] })
export class AdminModule {}
