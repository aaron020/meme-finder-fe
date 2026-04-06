import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FindApiService } from '../api/find-api.service';
import { FindResponse } from '../api/models/find-response';
import { SearchStateService } from '../search-state.service';

@Component({
  selector: 'app-search',
  imports: [ReactiveFormsModule],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent {
  private searchState = inject(SearchStateService)

  onInput(e: Event){
    const v = (e.target as HTMLInputElement).value;
    console.log(v)
    this.searchState.setTerm(v)
  }

}
