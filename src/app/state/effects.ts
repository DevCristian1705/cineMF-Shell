
import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as AppActions from './actions';
import { tap, of } from 'rxjs';
import { EventBus } from '../shared/event-bus'; 

@Injectable()
export class AppEffects {
 
  private actions$ = inject(Actions);
 
  sendShowMovie$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AppActions.shellShowMovie),
        tap((action) => {
          console.log('[ShellEffect] Enviando SHOW_MOVIE al remote', action);

          EventBus.emit({
            source: 'cine',
            type: 'SHOW_MOVIE',
            payload: { id: action.id }
          });
        })
      ),
    { dispatch: false }
  );

 listenRemoteEvents$ = createEffect(
  () =>
    EventBus.on().pipe(
      tap(evt => {
        console.log('[Shell] Evento recibido desde REMOTO MOVIES MF:', evt);

        if (evt.type === 'PING') {
          console.log('[Shell] PING recibido de MOVIES MF:', evt.payload);
        }

        if (evt.type === 'MOVIE_SHOWN') {
          console.log('[Shell] MOVIE_SHOWN recibido de MOVIESMF:', evt.payload); 
        }
      })
    ),
  { dispatch: false }
);
 
}