import { Component, ComponentRef, inject, OnDestroy, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { MicroFrontendService } from './micro-frontend.service';
import { Store } from '@ngrx/store';
import { selectRemoteEvent, shellShowMovie } from './state';
import { EventBus } from './shared/event-bus';

@Component({
  selector: 'app-root', 
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements  OnInit, OnDestroy{
 
  @ViewChild('movieList', {read: ViewContainerRef, static: true}) listContainer!: ViewContainerRef;
  @ViewChild('movieTickets', {read: ViewContainerRef, static: true}) movieTickets!: ViewContainerRef;

  private listComponentRef: ComponentRef<any> | null = null;
  private movieTicketsComponentRef: ComponentRef<any> | null = null;
  remoteEvent$ : any;
  
  private store = inject(Store);

  constructor(
    private microFrontendService: MicroFrontendService
  ) { 
     this.remoteEvent$ = this.store.select(selectRemoteEvent);
  }


  async ngOnInit() {   
    try {
      const listModule = await this.microFrontendService.loadRemotComponent(4201, 'moviesMF');  
      this.listContainer.clear();
      this.listComponentRef = this.listContainer.createComponent(listModule.AppComponent); 
      this.listComponentRef.changeDetectorRef.detectChanges();

      const movieTicketsModule = await this.microFrontendService.loadRemotComponent(4202, 'ticketsMF');  
      this.movieTickets.clear();
      this.movieTicketsComponentRef = this.movieTickets.createComponent(movieTicketsModule.AppComponent); 
      this.movieTicketsComponentRef.changeDetectorRef.detectChanges();


    

    } catch (error) {
      console.error('Error loading remote component in AppComponent:', error);
    }
  } 

  sendTest() { this.store.dispatch(shellShowMovie({ id: 99 })); }

  ngOnDestroy() {
    if (this.listComponentRef) {
      this.listComponentRef.destroy();
    }

    if (this.movieTicketsComponentRef) {
      this.movieTicketsComponentRef.destroy();
    }

  }


}

