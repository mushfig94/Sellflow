import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable, map} from 'rxjs';
import {ShoeModel} from '../models/shoe.model';

@Injectable({
  providedIn: 'root'
})
export class ShoeService {

  constructor(private http: HttpClient) {}

  private readonly productsApiUrl = 'http://localhost:3000/products';

  getAllShoes(): Observable<ShoeModel[]>{
    return this.http
      .get<{ shoes: ShoeModel[] }>(this.productsApiUrl)
      .pipe(map((products) => products.shoes));
  }

}
