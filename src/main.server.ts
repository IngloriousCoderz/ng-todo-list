import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { App } from './00-default-app/app';
import { config } from './00-default-app/app.config.server';

const bootstrap = (context: BootstrapContext) => bootstrapApplication(App, config, context);

export default bootstrap;
