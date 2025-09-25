import { Component } from '@angular/core';
import { ProductService } from '../products/product.service';
import { Product } from '../Models/product';
import { OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatCardModule} from '@angular/material/card';
@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule,MatCardModule],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']

})
export class ProductComponent implements OnInit {

 products:Product[]=[];
constructor(private productService:ProductService) {

  
}
ngOnInit(): void {
  this.productService.getproducts().subscribe({
    next: (data) => {
      console.log('Products from Mockoon API:', data);  // <-- logs all products
      this.products = data;
    },
    error: (err) => {
      console.error('Error fetching products:', err);
    }
  });
}

}
