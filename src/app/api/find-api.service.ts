import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { FindResponse } from './models/find-response';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FindApiService {
  private httpClient = inject(HttpClient)

  findImages(search: string): Observable<FindResponse[]>{
    const params = new HttpParams().set('search', search);
    return this.httpClient.get<FindResponse[]>(`https://h9i5jbbwj9.execute-api.us-east-1.amazonaws.com/v1/find`,
      {params}
    )
  }
}
