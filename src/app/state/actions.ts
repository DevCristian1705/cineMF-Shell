
import { createAction, props } from '@ngrx/store';

export const moviesLoadedFromRemote = createAction(
  '[moviesMF] Movies Loaded',
  props<{ movies: any[] }>()
);

export const ticketCreatedInRemote = createAction(
  '[ticketsMF] Ticket Created',
  props<{ ticket: any }>()
);
 
export const shellShowMovie = createAction(
  '[Shell] Show Movie',
  props<{ id: number }>()
);
 
 
// Actions que puede despachar el cine (si necesita iniciar procesos)
 export const loadMoviesFromApi = createAction('[cine] Load Movies From API');
 export const createTicket = createAction(  '[cine] Create Ticket',  props<{ ticket: any }>() );