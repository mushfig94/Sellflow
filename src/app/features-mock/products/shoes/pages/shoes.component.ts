import {Component, inject, OnInit} from '@angular/core';
import {ShoeService} from '../services/shoe.service';
import {ShoeModel} from '../models/shoe.model';

@Component({
  selector: 'app-shoes',
  imports: [],
  templateUrl: './shoes.component.html',
  styleUrl: './shoes.component.scss'
})
export class ShoesComponent implements OnInit {
  shoes: ShoeModel[] =[];
  isLoading = false;
  errorMessage = '';

  private shoesService = inject(ShoeService);

  images: any[] = [];

  ngOnInit(): void {
   this.getShoes();
  }

  getShoes(): void {
    this.isLoading = true;

    this.shoesService.getAllShoes().subscribe({
      next: (response) => {
        this.shoes = response;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Məhsulları yükləmək mümkün olmadı';
        this.isLoading = false;
        console.error(error);
      }
    });
  }
}
