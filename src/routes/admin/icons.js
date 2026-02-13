import React, { lazy } from 'react';
import { Routes, Route } from 'react-router-dom';

const Feathers = lazy(() => import('../../container/icons/FeatherIcons'));
const Fa = lazy(() => import('../../container/icons/FaIcons'));
const AntdIcons = lazy(() => import('../../container/icons/AntdIcons'));

function IconsRoute() {
  return (
    <Routes>
      <Route path="feathers" element={<Feathers />} />
      <Route path="font-awesome" element={<Fa />} />
      <Route path="antd" element={<AntdIcons />} />
    </Routes>
  );
}

export default IconsRoute;
