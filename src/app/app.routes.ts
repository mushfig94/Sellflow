import { Routes } from '@angular/router';
import { ShoesComponent } from './features-mock/products/shoes/pages/shoes.component';
import {ShirtComponent} from './features-mock/products/shirts/pages/shirt.component';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'products'
  },
  {
    path: 'products/shoes',
    component: ShoesComponent
  },
  {
    path: 'products/shirts',
    component: ShirtComponent
  }
];
