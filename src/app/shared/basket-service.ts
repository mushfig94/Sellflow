import {Injectable, inject} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable, forkJoin, of} from 'rxjs';

export interface BasketItem {
  productId: number;
  productName: string;
  price: number;
  currency: string;
  variantId: number;
  color: string;
  colorHex: string;
  image: string;
  size: string;
  quantity: number;
}

@Injectable({providedIn: 'root'})
export class BasketService {
  private readonly http = inject(HttpClient);
  private readonly basketApiUrl = 'http://localhost:3000/basket';

  addItems(items: BasketItem[]): Observable<BasketItem[]> {
    if (items.length === 0) return of([]);
    return forkJoin(items.map((item) => this.http.post<BasketItem>(this.basketApiUrl, item)));
  }
}
