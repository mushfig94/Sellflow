import {Component, inject, OnInit} from '@angular/core';
import {ShirtModel} from '../models/shirt.model';
import {ShirtService} from '../services/shirt.service';

@Component({
  selector: 'app-shoes',
  imports: [],
  templateUrl: 'shirt.html',
  styleUrl: 'shirt.scss'
})
export class ShirtComponent implements OnInit {
  shirts: ShirtModel[] = [];
  isLoading = false;
  errorMessage = '';

  private shirtService = inject(ShirtService);

  ngOnInit() {
    this.getShirts();
  }

  getShirts(){
    this.isLoading = true;

    this.shirtService.getAllShirts().subscribe({
      next: (response) => {
        this.shirts = response;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Məhsulları yükləmək mümkün olmadı'
        this.isLoading = false;
        console.log(error);
      }
    })
  }
}
