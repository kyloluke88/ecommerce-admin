import React, { lazy } from 'react';
import { Routes, Route } from 'react-router-dom';

const Users = lazy(() => import('../../container/pages/Users'));
const AddUser = lazy(() => import('../../container/pages/AddUsers'));
const DataTable = lazy(() => import('../../container/pages/UserListDataTable'));
const Team = lazy(() => import('../../container/pages/Team'));

function PagesRoute() {
  return (
    <Routes>
      <Route path="add-user/*" element={<AddUser />} />
      <Route path="list" element={<DataTable />} />
      <Route path="dataTable" element={<DataTable />} />
      <Route path="team" element={<Team />} />
      <Route path="*" element={<Users />} />
    </Routes>
  );
}

export default PagesRoute;
