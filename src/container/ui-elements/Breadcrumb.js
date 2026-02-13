import React from 'react';
import { Row, Col, Breadcrumb, Alert } from 'antd';
import FeatherIcon from 'feather-icons-react';
import { NavLink, Route, Routes, Link, useLocation } from 'react-router-dom';
import { HomeOutlined } from '@ant-design/icons';
import { BreadcrumbWrapperStyle } from './ui-elements-styled';
import { PageHeader } from '../../components/page-headers/page-headers';
import { Main } from '../styled';
import { Cards } from '../../components/cards/frame/cards-frame';
import { Button } from '../../components/buttons/buttons';
import { ShareButtonPageHeader } from '../../components/buttons/share-button/share-button';
import { ExportButtonPageHeader } from '../../components/buttons/export-button/export-button';
import { CalendarButtonPageHeader } from '../../components/buttons/calendar-button/calendar-button';

const menuItems = [
  {
    key: 'general',
    label: (
      <a target="_blank" rel="noopener noreferrer" href="http://www.alipay.com/">
        General
      </a>
    ),
  },
  {
    key: 'layout',
    label: (
      <a target="_blank" rel="noopener noreferrer" href="http://www.taobao.com/">
        Layout
      </a>
    ),
  },
  {
    key: 'navigation',
    label: (
      <a target="_blank" rel="noopener noreferrer" href="http://www.tmall.com/">
        Navigation
      </a>
    ),
  },
];

const Home = () => {
  const location = useLocation();
  const breadcrumbNameMap = {
    '/apps': 'Application List',
    '/apps/1': 'Application1',
    '/apps/2': 'Application2',
    '/apps/1/detail': 'Detail',
    '/apps/2/detail': 'Detail',
  };

  const pathSnippets = location.pathname.split('/').filter((i) => i);
  const extraBreadcrumbItems = pathSnippets.map((_, index) => {
    const url = `/${pathSnippets.slice(0, index + 1).join('/')}`;
    return {
      key: url,
      title: <Link to={url}>{breadcrumbNameMap[url]}</Link>,
    };
  });

  function Apps() {
    return (
      <ul className="app-list">
        <li>
          <Link to="/apps/1">Application1</Link>：<Link to="/apps/1/detail">Detail</Link>
        </li>
        <li>
          <Link to="/apps/2">Application2</Link>：<Link to="/apps/2/detail">Detail</Link>
        </li>
      </ul>
    );
  }

  const breadcrumbItems = [
    {
      key: 'home',
      title: <Link to="/">Home</Link>,
    },
  ].concat(extraBreadcrumbItems);

  return (
    <div className="demo">
      <div className="demo-nav">
        <Link to="/">Home</Link>
        <Link to="/apps">Application List</Link>
      </div>
      <Routes>
        <Route path="/apps" element={<Apps />} />
        <Route path="*" element={<span>Home Page</span>} />
      </Routes>
      <Alert style={{ margin: '16px 0', background: '#5F63F215' }} message="Click the navigation above to switch:" />
      <Breadcrumb items={breadcrumbItems} />
    </div>
  );
};

function Breadcrumbs() {
  return (
    <>
      <PageHeader
        title="Breadcrumb"
        buttons={[
          <div key="1" className="page-header-actions">
            <CalendarButtonPageHeader />
            <ExportButtonPageHeader />
            <ShareButtonPageHeader />
            <Button size="small" type="primary">
              <FeatherIcon icon="plus" size={14} />
              Add New
            </Button>
          </div>,
        ]}
      />
      <Main>
        <Row gutter={25}>
          <Col md={12} sm={24} xs={24}>
            <Cards title="Basic">
              <BreadcrumbWrapperStyle>
                <Breadcrumb
                  items={[
                    { title: 'Home' },
                    { title: <NavLink to="#">Application Center</NavLink> },
                    { title: <NavLink to="#">Application List</NavLink> },
                    { title: 'An Application' },
                  ]}
                />
              </BreadcrumbWrapperStyle>
            </Cards>
            <Cards title="Other Router Integration">
              <BreadcrumbWrapperStyle>
                <Home />
              </BreadcrumbWrapperStyle>
            </Cards>
            <Cards title="Bread crumbs with drop down menu">
              <BreadcrumbWrapperStyle>
                <Breadcrumb
                  items={[
                    { title: <NavLink to="#">Design</NavLink> },
                    { title: <NavLink to="#">Component</NavLink> },
                    {
                      title: <NavLink to="#"><span>General</span></NavLink>,
                      menu: { items: menuItems },
                    },
                    { title: 'Button' },
                  ]}
                />
              </BreadcrumbWrapperStyle>
            </Cards>
          </Col>
          <Col md={12} sm={24} xs={24}>
            <Cards title="With Icon">
              <BreadcrumbWrapperStyle>
                <Breadcrumb
                  items={[
                    { title: <HomeOutlined /> },
                    { title: <NavLink to="#">Application Center</NavLink> },
                    { title: <NavLink to="#"><span>Application List</span></NavLink> },
                    { title: 'An Application' },
                  ]}
                />
              </BreadcrumbWrapperStyle>
            </Cards>

            <Cards title="Configuring the Separator">
              <BreadcrumbWrapperStyle>
                <Breadcrumb
                  separator=">"
                  items={[
                    { title: 'Home' },
                    { title: <NavLink to="#">Application Center</NavLink> },
                    { title: <NavLink to="#">Application List</NavLink> },
                    { title: 'An Application' },
                  ]}
                />
              </BreadcrumbWrapperStyle>
            </Cards>

            <Cards title="Configuring the Separator">
              <BreadcrumbWrapperStyle>
                <Breadcrumb
                  separator=""
                  items={[
                    { title: 'Location' },
                    { type: 'separator', separator: ':' },
                    { title: <NavLink to="#">Application Center</NavLink> },
                    { type: 'separator' },
                    { title: <NavLink to="#">Application List</NavLink> },
                    { type: 'separator' },
                    { title: 'An Application' },
                  ]}
                />
              </BreadcrumbWrapperStyle>
            </Cards>
          </Col>
        </Row>
      </Main>
    </>
  );
}

export default Breadcrumbs;
