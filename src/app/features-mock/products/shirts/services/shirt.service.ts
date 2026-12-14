import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable, map} from 'rxjs';
import {ShirtModel} from '../models/shirt.model';

@Injectable({
  providedIn: 'root',
})
export class ShirtService {
  constructor(private http: HttpClient) {}

  private readonly productsApiUrl = 'http://localhost:3000/products';

  getAllShirts():Observable<ShirtModel[]>{
    return this.http
      .get<{ shirts: ShirtModel[] }>(this.productsApiUrl)
      .pipe(map((products) => products.shirts));
  }
}
