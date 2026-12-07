import { Component } from '@angular/core';
import { Banner } from '../banner/banner';
import { Promotion } from '../promotion/promotion';
import { Products } from '../products/products';
import { Categories } from '../categories/categories';

@Component({
  imports: [Banner, Categories, Products, Promotion],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
