import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Products } from './components/products/products';
import { About } from './components/about/about';
import { Signup } from './components/signup/signup';
import { Signin } from './components/signin/signin';
import { ShoppingCart } from './components/shopping-cart/shopping-cart';
import { Contact } from './components/contact/contact';
import { ProductDetails } from './components/product-details/product-details';
import { AddProduct } from './components/add-product/add-product';
import { Admin } from './components/admin/admin';
import { ProductInfo } from './components/product-info/product-info';

export const routes: Routes = [
    { path: "", component: Home },
    { path: "products", component: Products },
    { path: "about", component: About },
    { path: "signup", component: Signup },
    { path: "signin", component: Signin },
    { path: "shopping-cart", component: ShoppingCart },
    { path: "contact", component: Contact },
    { path: "product-details", component: ProductDetails },
    { path: "addproduct", component: AddProduct },
    { path: "admin", component: Admin },
    { path: "productInfo/:id", component: ProductInfo },
    { path: "editProduct/:id", component: AddProduct },
];
