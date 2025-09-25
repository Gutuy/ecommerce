import { Routes,RouterModule } from '@angular/router';
import { ProductComponent } from './product/product.component';
export const routes: Routes = [
    {path:'',redirectTo:'/products',pathMatch:'full'},
    {path:'products', component:ProductComponent}
];
