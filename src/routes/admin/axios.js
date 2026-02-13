import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Spin } from 'antd';

const AxiosView = lazy(() => import('../../container/crud/axios/Index'));
const AxiosAdd = lazy(() => import('../../container/crud/axios/Add'));
const AxiosEdit = lazy(() => import('../../container/crud/axios/Edit'));

const AxiosRoute = () => {
  return (
    <Routes>
      <Route path="crud/axios-view" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <AxiosView />
        </Suspense>
      } />
      <Route path="crud/axios-add" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <AxiosAdd />
        </Suspense>
      } />
      <Route path="crud/edit/:id" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <AxiosEdit />
        </Suspense>
      } />
    </Routes>
  );
};

export default AxiosRoute;
