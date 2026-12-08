import { Component, computed, signal } from '@angular/core';
import { Product } from '../../models/product.interface';
import { PRODUCTS } from '../../data/products';

@Component({
  imports: [],
  standalone:true,
  selector: 'app-product-cart',
  styleUrl: './product-cart.scss',
  templateUrl: './product-cart.html',
})
export class ProductCart {
  productArr = signal<Product[]>(PRODUCTS);
  selectedProduct = signal<Product | undefined>(undefined);
  quantity = signal(1) // writabel signal
  discount = signal(10)

  // console.log(this.quantity())
  
  
  onSelectedProduct(event:Event){
    const element = event.target as HTMLSelectElement
    const id = Number(element.value)
    const product = this.productArr().find(prod => prod.id === id)
    this.selectedProduct.set(product)
    this.quantity.set(1)
  }
  
  onQuantityInc(){
    this.quantity.update(val => val + 1)
  }
  onQuantityDec(){
    this.quantity.update(val => Math.max(1, val-1))
  }

  onQuantityChange(event: Event){
    const input = event.target as HTMLInputElement;
    const value = Number(input.value)
    this.quantity.set(Number.isFinite(value)? Math.max(1,Math.floor(value)):1)
  }

  discountAmount = computed(()=>{
    return this.total() * this.discount()/100;
  });

  price = computed(()=>{
    return this.selectedProduct()?.price??0
  })

  total = computed(()=>{
    return this.price() * this.quantity()
  })

  finalTotal = computed(()=>{
    return this.total() - this.discountAmount();
  })
}
