import {Component, OnInit} from '@angular/core';
import {ShoeModel} from '../models/shoe.model';

export const Shoe_Mock: ShoeModel[] = [
  {
    id: 1,
    name: '',
    price: 160,
    currency: 'AZN',
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
  }
]

@Component({
  selector: 'app-shoes',
  imports: [],
  templateUrl: './shoes.component.html',
  styleUrl: './shoes.component.scss'
})
export class ShoesComponent implements OnInit {
  constructor() {
  }


    ngOnInit(): void {
    }

  protected readonly Shoe_Mock = Shoe_Mock;
}
