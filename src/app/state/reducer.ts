
import { createReducer, on } from '@ngrx/store';
import * as AppActions from './actions';

export interface AppState {
  movies: any[];
  tickets: any[];
  lastUpdated?: string | null;
}

export const initialState: AppState = {
  movies: [],
  tickets: [],
  lastUpdated: null
};

export const appReducer = createReducer(
  initialState,
  on(AppActions.moviesLoadedFromRemote, (state, { movies }) => ({
    ...state,
    movies,
    lastUpdated: new Date().toISOString()
  })),
  on(AppActions.ticketCreatedInRemote, (state, { ticket }) => ({
    ...state,
    tickets: [...state.tickets, ticket],
    lastUpdated: new Date().toISOString()
  })), 
  on(AppActions.shellShowMovie, (state) => ({
    ...state,
    lastUpdated: new Date().toISOString()
  })),
  // ejemplo: shell crea ticket (puede ser usado localmente)
  on(AppActions.createTicket, (state, { ticket }) => ({
    ...state,
    tickets: [...state.tickets, ticket],
    lastUpdated: new Date().toISOString()
  }))
);