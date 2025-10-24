import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './06-services-cs/app.config';
import { App } from './06-services-cs/app';

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
