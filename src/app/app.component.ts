import { AfterViewInit, Component } from '@angular/core';
import { initFlowbite } from 'flowbite';
import { MainLayoutComponent } from './core/layout/main-layout/main-layout';

@Component({
  selector: 'app-root',
  imports: [MainLayoutComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements AfterViewInit {
  title = 'sellflow';

  ngAfterViewInit(): void {
    initFlowbite();
  }
}
