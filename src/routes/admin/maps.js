import React, { lazy } from 'react';
import { Routes, Route } from 'react-router-dom';

const GoogleMaps = lazy(() => import('../../container/maps/GoogleMaps'));
const Osm = lazy(() => import('../../container/maps/Leaflet'));
const Vector = lazy(() => import('../../container/maps/Vector'));

function MapRoutes() {
  return (
    <Routes>
      <Route path="google" element={<GoogleMaps />} />
      <Route path="leaflet" element={<Osm />} />
      <Route path="vector" element={<Vector />} />
    </Routes>
  );
}

export default MapRoutes;
