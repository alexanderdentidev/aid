import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { motionForced } from './app/motion';

// `?motion` in the URL turns animations on even when the system asks for
// reduced motion (see styles.scss), which makes them easy to preview.
if (motionForced()) document.documentElement.classList.add('force-motion');

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
