import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './05-client-server/app.config';
import { App } from './05-client-server/app';

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
