import { loadRemoteModule } from '@angular-architects/native-federation';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MicroFrontendService {

  constructor() { }

  async loadRemotComponent(port: number, remoteName: string) {
    try {
      return await loadRemoteModule({
        exposedModule: './Component',
        remoteName: remoteName,
        remoteEntry: `http://localhost:${port}/remoteEntry.js`,
        fallback: 'unauthorized'
      });
    } catch (error) {
      console.error(`Error loading remote ${port} componente:`, error);
      throw error;
    }

  }
}
