import React, { lazy, Suspense } from 'react';
import { Spin } from 'antd';
import { Routes, Route } from 'react-router-dom';

const Dashboard = lazy(() => import('../../container/dashboard'));
const Ecommerce = lazy(() => import('../../container/dashboard/Ecommerce'));
const Business = lazy(() => import('../../container/dashboard/Business'));
const Performance = lazy(() => import('../../container/dashboard/Performance'));
const CRM = lazy(() => import('../../container/dashboard/CRM'));
const Sales = lazy(() => import('../../container/dashboard/Sales'));

function DashboardRoutes() {
  return (
    <Suspense fallback={<div className="spin"><Spin /></div>}>
      <Routes>
        <Route index element={<Dashboard />} />
        <Route path="social" element={<Dashboard />} />
        <Route path="eco" element={<Ecommerce />} />
        <Route path="business" element={<Business />} />
        <Route path="performance" element={<Performance />} />
        <Route path="crm" element={<CRM />} />
        <Route path="sales" element={<Sales />} />
      </Routes>
    </Suspense>
  );
}

export default DashboardRoutes;
