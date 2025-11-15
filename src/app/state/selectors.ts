
import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AppState } from '../interface/state-interface';
 
export const selectApp = createFeatureSelector<any>('app');

export const selectRemoteEvent = createSelector(
  selectApp,
  state => state.remoteEvent
);
 
export const selectAppState = createFeatureSelector<AppState>('app');

export const selectMovies = createSelector(
  selectAppState,
  (state) => state?.movies ?? []
);

export const selectTickets = createSelector(
  selectAppState,
  (state) => state?.tickets ?? []
);

export const selectLastUpdated = createSelector(
  selectAppState,
  (state) => state?.lastUpdated ?? null
);