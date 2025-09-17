import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/appbundle/app.config';
import { App } from './app/appbundle/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
