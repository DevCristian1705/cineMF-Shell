import { Subject, Observable } from 'rxjs';

declare global {
  interface Window { __CINE_EVENT_BUS__?: Subject<any>; }
}

const bus = (window.__CINE_EVENT_BUS__ ||= new Subject<any>());

export const EventBus = {
  emit(event: any) { bus.next(event); },
  on(): Observable<any> { return bus.asObservable(); }
};