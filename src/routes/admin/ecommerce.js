import React, { lazy } from 'react';
import { Routes, Route } from 'react-router-dom';

const Product = lazy(() => import('../../container/ecommerce/product/Products'));
const ProductAdd = lazy(() => import('../../container/ecommerce/product/AddProduct'));
const ProductEdit = lazy(() => import('../../container/ecommerce/product/EditProduct'));
const ProductDetails = lazy(() => import('../../container/ecommerce/product/ProductDetails'));
const Invoice = lazy(() => import('../../container/ecommerce/Invoice'));
const Orders = lazy(() => import('../../container/ecommerce/Orders'));
const Sellers = lazy(() => import('../../container/ecommerce/Sellers'));
const Cart = lazy(() => import('../../container/ecommerce/Cart'));

function EcommerceRoute() {
  return (
    <Routes>
      <Route path="products/*" element={<Product />} />
      <Route path="add-product" element={<ProductAdd />} />
      <Route path="edit-product" element={<ProductEdit />} />
      <Route path="productDetails/:id" element={<ProductDetails />} />
      <Route path="invoice" element={<Invoice />} />
      <Route path="orders" element={<Orders />} />
      <Route path="sellers" element={<Sellers />} />
      <Route path="cart/*" element={<Cart />} />
    </Routes>
  );
}

export default EcommerceRoute;
