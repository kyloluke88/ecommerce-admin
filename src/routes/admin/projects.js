import React, { lazy } from 'react';
import { Routes, Route } from 'react-router-dom';

const Project = lazy(() => import('../../container/project/Project'));
const ProjectDetails = lazy(() => import('../../container/project/ProjectDetails'));
const ProjectCreate = lazy(() => import('../../container/project/ProjectCreate'));

function ProjectRoutes() {
  return (
    <Routes>
      <Route path="projectDetails/:id/*" element={<ProjectDetails />} />
      <Route path="view/*" element={<Project />} />
      <Route path="create/*" element={<ProjectCreate />} />
    </Routes>
  );
}

export default ProjectRoutes;
