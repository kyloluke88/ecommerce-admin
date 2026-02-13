import React, { Suspense, lazy } from 'react';
import { Spin } from 'antd';
import { Routes, Route } from 'react-router-dom';

import DashboardRoutes from './dashboard';
import Ecommerce from './ecommerce';
import Pages from './pages';
import Users from './users';
import Widgets from './widgets';
import Features from './features';
import Gallery from './gallery';
import Components from './components';
import Charts from './charts';
import Maps from './maps';
import Icons from './icons';
import Tables from './table';
import Axios from './axios';
import withAdminLayout from '../../layout/withAdminLayout';

const Projects = lazy(() => import('./projects'));
const Calendars = lazy(() => import('../../container/Calendar'));

const Inbox = lazy(() => import('../../container/email/Email'));
const Chat = lazy(() => import('../../container/chat/ChatApp'));
const Myprofile = lazy(() => import('../../container/profile/myProfile/Index'));
const ToDo = lazy(() => import('../../container/toDo/ToDo'));
const Note = lazy(() => import('../../container/note/Note'));
const Contact = lazy(() => import('../../container/contact/Contact'));
const ContactGrid = lazy(() => import('../../container/contact/ContactGrid'));
const ContactAddNew = lazy(() => import('../../container/contact/AddNew'));
const Calendar = lazy(() => import('../../container/calendar/Calendar'));
// const FileManager = lazy(() => import('../../container/fileManager/FileManager'));
const Kanban = lazy(() => import('../../container/kanban/Index'));
const Task = lazy(() => import('../../container/task/Index'));
const ChangeLog = lazy(() => import('../../container/pages/ChangeLog'));
const Import = lazy(() => import('../../container/importExport/Import'));
const Export = lazy(() => import('../../container/importExport/Export'));
const FormLayouts = lazy(() => import('../../container/forms/FormLayout'));
const FormElements = lazy(() => import('../../container/forms/FormElements'));
const FormComponents = lazy(() => import('../../container/forms/FormComponents'));
const FormValidation = lazy(() => import('../../container/forms/FormValidation'));
const Wizards = lazy(() => import('../../container/pages/wizards/Wizards'));
const Editors = lazy(() => import('../../container/pages/Editor'));
const Banners = lazy(() => import('../../container/pages/Banners'));
const Testimonials = lazy(() => import('../../container/pages/Testimonials'));
const Settings = lazy(() => import('../../container/profile/settings/Settings'));
const Pricing = lazy(() => import('../../container/pages/PricingTable'));
const Faq = lazy(() => import('../../container/pages/Faq'));
const Maintenance = lazy(() => import('../../container/pages/Maintenance'));
const NotFound = lazy(() => import('../../container/pages/404'));
const ComingSoon = lazy(() => import('../../container/pages/ComingSoon'));
const BlankPage = lazy(() => import('../../container/pages/BlankPage'));
const SearchResult = lazy(() => import('../../container/pages/SearchResult'));
const Support = lazy(() => import('../../container/pages/support'));
const KnowledgeBase = lazy(() => import('../../container/pages/knowledgeBase/Index'));
const AllArticle = lazy(() => import('../../container/pages/knowledgeBase/AllArticle'));
const KnowledgeSingle = lazy(() => import('../../container/pages/knowledgeBase/SingleKnowledge'));

function Admin() {
  return (
    <Routes>
      <Route path="/*" element={<DashboardRoutes />} />
      <Route path="ecommerce/*" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Ecommerce />
        </Suspense>
      } />
      <Route path="pages/*" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Pages />
        </Suspense>
      } />
      <Route path="components/*" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Components />
        </Suspense>
      } />
      <Route path="features/*" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Features />
        </Suspense>
      } />
      <Route path="crud/*" element={<Axios />} />
      <Route path="users/*" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Users />
        </Suspense>
      } />
      <Route path="gallery/*" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Gallery />
        </Suspense>
      } />
      <Route path="charts/*" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Charts />
        </Suspense>
      } />
      <Route path="maps/*" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Maps />
        </Suspense>
      } />
      <Route path="icons/*" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Icons />
        </Suspense>
      } />
      <Route path="tables/*" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Tables />
        </Suspense>
      } />
      <Route path="project/*" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Projects />
        </Suspense>
      } />
      <Route path="calendar" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Calendars />
        </Suspense>
      } />
      <Route path="app/kanban" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Kanban />
        </Suspense>
      } />
      <Route path="email/single/:id/*" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Inbox />
        </Suspense>
      } />
      <Route path="email/:page" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Inbox />
        </Suspense>
      } />
      <Route path="main/chat/*" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Chat />
        </Suspense>
      } />
      <Route path="profile/myProfile/*" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Myprofile />
        </Suspense>
      } />
      <Route path="app/to-do" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <ToDo />
        </Suspense>
      } />
      <Route path="app/note/*" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Note />
        </Suspense>
      } />
      <Route path="app/task/*" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Task />
        </Suspense>
      } />
      <Route path="contact/list" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Contact />
        </Suspense>
      } />
      <Route path="contact/grid" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <ContactGrid />
        </Suspense>
      } />
      <Route path="contact/addNew" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <ContactAddNew />
        </Suspense>
      } />
      <Route path="app/calendar/*" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Calendar />
        </Suspense>
      } />
      <Route path="widgets/*" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Widgets />
        </Suspense>
      } />
      <Route path="changelog" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <ChangeLog />
        </Suspense>
      } />
      <Route path="importExport/import" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Import />
        </Suspense>
      } />
      <Route path="importExport/export" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Export />
        </Suspense>
      } />
      <Route path="form-layout" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <FormLayouts />
        </Suspense>
      } />
      <Route path="form-elements" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <FormElements />
        </Suspense>
      } />
      <Route path="form-components" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <FormComponents />
        </Suspense>
      } />
      <Route path="form-validation" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <FormValidation />
        </Suspense>
      } />
      <Route path="wizards/*" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Wizards />
        </Suspense>
      } />
      <Route path="editor" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Editors />
        </Suspense>
      } />
      <Route path="banners" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Banners />
        </Suspense>
      } />
      <Route path="testimonials" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Testimonials />
        </Suspense>
      } />
      <Route path="settings/*" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Settings />
        </Suspense>
      } />
      <Route path="pricing" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Pricing />
        </Suspense>
      } />
      <Route path="faq" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Faq />
        </Suspense>
      } />
      <Route path="maintenance" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Maintenance />
        </Suspense>
      } />
      <Route path="404" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <NotFound />
        </Suspense>
      } />
      <Route path="comingSoon" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <ComingSoon />
        </Suspense>
      } />
      <Route path="starter" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <BlankPage />
        </Suspense>
      } />
      <Route path="search" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <SearchResult />
        </Suspense>
      } />
      <Route path="support" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <Support />
        </Suspense>
      } />
      <Route path="knowledgebase/*" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <KnowledgeBase />
        </Suspense>
      } />
      <Route path="all-articles" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <AllArticle />
        </Suspense>
      } />
      <Route path="knowledgebaseSingle/:id" element={
        <Suspense fallback={<div className="spin"><Spin /></div>}>
          <KnowledgeSingle />
        </Suspense>
      } />
    </Routes>
  );
}

export default withAdminLayout(Admin);
