import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AdminComponent } from './theme/layout/admin/admin.component';

// Các component liên quan account
import { AccountListComponent } from './account/account-list/account-list.component';
import { AccountEditComponent } from './account/account-edit/account-edit.component';
import { AccountCreateComponent } from './account/account-create/account-create.component';

import { AuthGuard } from './auth-guard.guard';

// Các component liên quan hóa đơn (invoice)
import { InvoicePendingComponent } from './invoice/invoice-pending/invoice-pending.component';
import { InvoiceDeliveryComponent } from './invoice/invoice-delivery/invoice-delivery.component';
import { InvoiceCompleteComponent } from './invoice/invoice-complete/invoice-complete.component';
import { InvoiceCancelledComponent } from './invoice/invoice-canceller/invoice-cancelled.component';
import { InvoiceDetailedComponent } from './invoice/invoice-detailed/invoice-detailed.component';

// Các component liên quan brand
import { BrandEditComponent } from './brand/brand-edit/brand-edit.component';
import { BrandListComponent } from './brand/brand-list/brand-list.component';
import { BrandAddComponent } from './brand/brand-create/brand-add.component';

// Các component liên quan supplier
import { SupplierListComponent } from './supplier/list/supplier-list.component';
import { SupplierAddComponent } from './supplier/add/supplier-add.component';
import { SupplierEditComponent } from './supplier/edit/supplier-edit.component';

// Các component liên quan distinctive
import { DistinctiveListComponent } from './distinctive/list/distinctive-list.component';
import { DistinctiveCreateComponent } from './distinctive/create/distinctive-create.component';
import { DistinctiveEditComponent } from './distinctive/edit/distinctive-edit.component';

// Các component liên quan category
import { AddCategoryComponent } from './category/add/add-category.component';
import { EditCategoryComponent } from './category/edit/edit-category.component';
import { ListCategoryComponent } from './category/list/list-category.component';
// Các component liên quan product
import { ProductListComponent } from './product/list/product-list.component';
import { ProductAddComponent } from './product/add/product-add.component';
import { ProductEditComponent } from './product/edit/product-edit.component';
import AuthSigninComponent from './demo/pages/authentication/auth-signin/auth-signin.component';

// Các component liên quan banner
import { BannerListComponent } from './banner/list/banner-list.component';
import { BannerCreateComponent } from './banner/create/banner-create.component';
import { BannerEditComponent } from './banner/edit/banner-edit.component';

const routes: Routes = [
  { path: 'authentication/login', component: AuthSigninComponent },

  {
    path: '',
    component: AdminComponent,
    canActivate: [AuthGuard],  // Đảm bảo AuthGuard bảo vệ tất cả các tuyến đường con
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./demo/dashboard/dashboard.component').then(m => m.default),
      },
  // Các route cho tài khoản
      { path: 'accounts', component: AccountListComponent },
      { path: 'accounts/edit/:id', component: AccountEditComponent },
      { path: 'accounts/create', component: AccountCreateComponent },

  // Các route cho invoice
      { path: 'invoice-pending', component: InvoicePendingComponent },
      { path: 'invoice-delivery', component: InvoiceDeliveryComponent },
      { path: 'invoice-complete', component: InvoiceCompleteComponent },
      { path: 'invoice-cancelled', component: InvoiceCancelledComponent },
      { path: 'detail/:id', component: InvoiceDetailedComponent },

  // Các route cho brand
      { path: 'brands', component: BrandListComponent },
      { path: 'brands/create', component: BrandAddComponent },
      { path: 'brands/edit/:id', component: BrandEditComponent },

  // Các route cho supplier
      { path: 'suppliers', component: SupplierListComponent },
      { path: 'suppliers/create', component: SupplierAddComponent },
      { path: 'suppliers/edit/:id', component: SupplierEditComponent },

  // Các route cho distinctive
      { path: 'distinctives', component: DistinctiveListComponent },
      { path: 'distinctives/create', component: DistinctiveCreateComponent },
      { path: 'distinctives/edit/:id', component: DistinctiveEditComponent },

  // Các route cho category
      { path: 'categories', component: ListCategoryComponent },
      { path: 'categories/create', component: AddCategoryComponent },
      { path: 'categories/edit/:id', component: EditCategoryComponent },

  // Các route cho banners
      { path: 'banners', component: BannerListComponent },
      { path: 'banners/create', component: BannerCreateComponent },
      { path: 'banners/edit/:id', component: BannerEditComponent },
      
  // Các route cho products
      { path: 'products', component: ProductListComponent },
      { path: 'products/create', component: ProductAddComponent },
      { path: 'products/edit/:id', component: ProductEditComponent },

      
      // { path: 'products/create', component: ProductAddComponent },
      // { path: 'products/edit/:id', component: ProductEditComponent },
  // Redirect mặc định (đã có redirectTo ở đầu route)
      { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
    ],
  },

  // Route wildcard: chuyển hướng về login nếu user truy cập path không hợp lệ
  { path: '**', redirectTo: '/authentication/login' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
