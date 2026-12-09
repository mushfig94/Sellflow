import {Injectable} from '@angular/core';
import {NgxSpinnerService} from 'ngx-spinner';

@Injectable({
  providedIn: 'root'
})
export class CustomSpinnerService {
  constructor(private spinnerService: NgxSpinnerService) {
  }

  showByName(name: string) {
    this.spinnerService.show(name);
  }

  hideByName(name: string) {
    this.spinnerService.hide(name);
  }
}
