import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SearchStateService {
  readonly term = signal(''); 
  setTerm(value: string) {
    this.term.set(value);
  }
}
