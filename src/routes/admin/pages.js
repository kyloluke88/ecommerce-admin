import React, { lazy } from 'react';
import { Routes, Route } from 'react-router-dom';

const NotFound = lazy(() => import('../../container/pages/404'));
const Support = lazy(() => import('../../container/pages/support'));
const Maintenance = lazy(() => import('../../container/pages/Maintenance'));
const Pricing = lazy(() => import('../../container/pages/PricingTable'));
const Faq = lazy(() => import('../../container/pages/Faq'));
const Search = lazy(() => import('../../container/pages/SearchResult'));
const ComingSoon = lazy(() => import('../../container/pages/ComingSoon'));
const BlankPage = lazy(() => import('../../container/pages/BlankPage'));
const Wizards = lazy(() => import('../../container/pages/wizards/Wizards'));
const Settings = lazy(() => import('../../container/profile/settings/Settings'));
const KnowledgeBase = lazy(() => import('../../container/pages/knowledgeBase/Index'));
const AllArticle = lazy(() => import('../../container/pages/knowledgeBase/AllArticle'));
const KnowledgeSingle = lazy(() => import('../../container/pages/knowledgeBase/SingleKnowledge'));
const ChangeLog = lazy(() => import('../../container/pages/ChangeLog'));

function PagesRoute() {
  return (
    <Routes>
      <Route path="404" element={<NotFound />} />
      <Route path="support" element={<Support />} />
      <Route path="maintenance" element={<Maintenance />} />
      <Route path="Pricing" element={<Pricing />} />
      <Route path="faq" element={<Faq />} />
      <Route path="search" element={<Search />} />
      <Route path="starter" element={<BlankPage />} />
      <Route path="comingSoon" element={<ComingSoon />} />
      <Route path="wizards/*" element={<Wizards />} />
      <Route path="settings/*" element={<Settings />} />
      <Route path="knowledgeBase/*" element={<KnowledgeBase />} />
      <Route path="all-articles" element={<AllArticle />} />
      <Route path="knowledgebaseSingle/:id" element={<KnowledgeSingle />} />
      <Route path="changelog" element={<ChangeLog />} />
    </Routes>
  );
}

export default PagesRoute;
