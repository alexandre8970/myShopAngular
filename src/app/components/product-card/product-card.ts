import { CurrencyPipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component, EventEmitter, Input, input, Output } from '@angular/core';

@Component({
  imports: [TitleCasePipe, UpperCasePipe, CurrencyPipe],
  selector: 'app-product-card',
  styleUrl: './product-card.css',
  templateUrl: './product-card.html',
})
export class ProductCard {

  @Input() obj: any;
  @Output() deleteProd = new EventEmitter; 

  delete(id: any) {
    this.deleteProd.emit(id);
  }

}
