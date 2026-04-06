import { Component, inject, signal } from '@angular/core';
import { SearchStateService } from '../search-state.service';
import { FindApiService } from '../api/find-api.service';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, map, tap, switchMap, filter, finalize, catchError, of} from 'rxjs';
import { MemeImageComponent } from '../meme-image/meme-image.component';

@Component({
  selector: 'app-image-grid',
  imports: [MemeImageComponent],
  templateUrl: './image-grid.component.html',
  styleUrl: './image-grid.component.css'
})
export class ImageGridComponent {
  private searchState = inject(SearchStateService)
  private findApi = inject(FindApiService)

  private term$ = toObservable(this.searchState.term)

  readonly loading = signal(false)

  readonly results = toSignal(
    this.term$.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      map(t => t.trim()),
      tap(t => {
        this.loading.set(t.length > 0)
      }),
      filter(t => t.length > 0),
      switchMap(t => 
        this.findApi.findImages(t).pipe(
          finalize(() => this.loading.set(false)),
          catchError(() => {
            this.loading.set(false)
            return of([])
          })
        ))
    ),
    { initialValue: [] as any[] }
  );

}
