import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { initFlowbite } from 'flowbite';
import {ShoesComponent} from './layout/features-mock/products/shoes/pages/shoes.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ShoesComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'sellflow';

  ngOnInit(): void {
    initFlowbite();
  }
}
