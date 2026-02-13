import React, { lazy } from 'react';
import { Routes, Route } from 'react-router-dom';

const Gallery = lazy(() => import('../../container/pages/Gallery'));
const GalleryTwo = lazy(() => import('../../container/pages/GalleryTwo'));

function GalleryRoute() {
  return (
    <Routes>
      <Route path="two" element={<GalleryTwo />} />
      <Route path="one" element={<Gallery />} />
    </Routes>
  );
}

export default GalleryRoute;
