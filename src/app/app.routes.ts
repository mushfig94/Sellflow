import { Routes } from '@angular/router';
import { ShoesComponent } from './features-mock/products/shoes/pages/shoes.component';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'products/shoes'
  },
  // {
  //   path: 'products/shoes',
  //   component: ShoesComponent
  // }
];
