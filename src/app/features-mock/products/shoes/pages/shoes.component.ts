import {Component, OnInit} from '@angular/core';
import { Shoe_Mock } from '../data/shoe.data';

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
