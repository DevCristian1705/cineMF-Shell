import { bootstrapApplication } from '@angular/platform-browser'; 
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { AppComponent } from './app/app.component';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects'; 
import { appReducer } from './app/state';
import { AppEffects } from './app/state/effects';
 
bootstrapApplication(AppComponent, {
  providers: [
    provideStore(appReducer),
    provideEffects([AppEffects]),   
    provideStoreDevtools({ maxAge: 25 }),
  ]
})
.catch(err => console.error(err));