import React, { useState, lazy, Suspense } from 'react';
import { Row, Col, Badge, Skeleton } from 'antd';
import { useSelector } from 'react-redux';
import { Routes, Route, NavLink } from 'react-router-dom';
import FeatherIcon from 'feather-icons-react';
import { Scrollbars } from 'react-custom-scrollbars-2';
import { UL, Content, ChatSidebar } from './style';
import PrivetChat from './overview/PrivetChat';
import GroupChat from './overview/GroupChat';
import AllContacts from './overview/AllContacts';
import { AutoComplete } from '../../components/autoComplete/autoComplete';
import { Main } from '../styled';
import { Button } from '../../components/buttons/buttons';
import { Cards } from '../../components/cards/frame/cards-frame';
import { PageHeader } from '../../components/page-headers/page-headers';

import { ShareButtonPageHeader } from '../../components/buttons/share-button/share-button';
import { ExportButtonPageHeader } from '../../components/buttons/export-button/export-button';
import { CalendarButtonPageHeader } from '../../components/buttons/calendar-button/calendar-button';

const SingleChat = lazy(() => import('./overview/singleChat'));
const SingleGroup = lazy(() => import('./overview/SingleGroupChat'));

function ChatApp() {

  const { rtl, searchData } = useSelector(state => {
    return {
      rtl: state.ChangeLayoutMode.rtlData,
      searchData: state.headerSearchData,
    };
  });
  const left = !rtl ? 'left' : 'right';
  const [state, setState] = useState({
    search: searchData,
    me: 'woadud@gmail.com',
  });
  
  const chatPath = '/admin/main/chat';

  const { notData } = state;

  const patternSearch = searchText => {
    const data = searchData.filter(item => item.title.toUpperCase().startsWith(searchText.toUpperCase()));
    setState({
      ...state,
      search: data,
    });
  };

  const renderView = ({ style, ...reset }) => {
    const customStyle = {
      marginRight: 'auto',
      [rtl ? 'left' : 'right']: '2px',
      [rtl ? 'marginLeft' : 'marginRight']: '-19px',
    };
    return <div {...reset} style={{ ...style, ...customStyle }} />;
  };

  const renderThumbVertical = ({ style, ...reset }) => {
    const thumbStyle = {
      borderRadius: 6,
      backgroundColor: '#F1F2F6',
      [left]: '2px',
    };
    return <div style={{ ...style, ...thumbStyle }} {...reset} />;
  };

  const renderTrackVertical = () => {
    const thumbStyle = {
      position: 'absolute',
      width: '6px',
      transition: 'opacity 200ms ease 0s',
      opacity: 0,
      [rtl ? 'left' : 'right']: '6px',
      bottom: '2px',
      top: '2px',
      borderRadius: '3px',
    };
    return <div style={thumbStyle} />;
  };

  const renderThumbHorizontal = ({ style, ...reset }) => {
    const thumbStyle = {
      borderRadius: 6,
      backgroundColor: '#F1F2F6',
    };
    return <div style={{ ...style, ...thumbStyle }} {...reset} />;
  };

  return (
    <>
      <PageHeader
        ghost
        title="Chat"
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
        <Row gutter={30}>
          <Col xxl={7} lg={10} xs={24}>
            <ChatSidebar>
              <Cards headless>
                <div className="chatbox-search">
                  <AutoComplete onSearch={patternSearch} dataSource={notData} width="100%" patterns />
                </div>
                <nav>
                  <UL>
                    <li>
                      <NavLink className={({ isActive }) => isActive ? "active" : ""} to={`${chatPath}/private/rofiq@gmail.com`}>
                        Private Chat
                      </NavLink>
                    </li>
                    <li>
                      <NavLink className={({ isActive }) => isActive ? "active" : ""} to={`${chatPath}/group/1`}>
                        Group Chat
                        <Badge className="badge-error" count={3} />
                      </NavLink>
                    </li>
                    <li>
                      <NavLink className={({ isActive }) => isActive ? "active" : ""} to={`${chatPath}/all/rofiq@gmail.com`}>
                        All Contacts
                      </NavLink>
                    </li>
                  </UL>
                </nav>
                <Content>
                  <Scrollbars
                    className="custom-scrollbar"
                    autoHide
                    autoHideTimeout={500}
                    autoHideDuration={200}
                    renderThumbHorizontal={renderThumbHorizontal}
                    renderThumbVertical={renderThumbVertical}
                    renderView={renderView}
                    renderTrackVertical={renderTrackVertical}
                  >
                    <Routes>
                      <Route path="private" element={
                        <Suspense fallback={<Cards headless><Skeleton avatar paragraph={{ rows: 10 }} active /></Cards>}>
                          <PrivetChat />
                        </Suspense>
                      } />
                      <Route path="private/:id" element={
                        <Suspense fallback={<Cards headless><Skeleton avatar paragraph={{ rows: 10 }} active /></Cards>}>
                          <PrivetChat />
                        </Suspense>
                      } />
                      <Route path="group" element={
                        <Suspense fallback={<Cards headless><Skeleton avatar paragraph={{ rows: 10 }} active /></Cards>}>
                          <GroupChat />
                        </Suspense>
                      } />
                      <Route path="group/:id" element={
                        <Suspense fallback={<Cards headless><Skeleton avatar paragraph={{ rows: 10 }} active /></Cards>}>
                          <GroupChat />
                        </Suspense>
                      } />
                      <Route path="all" element={
                        <Suspense fallback={<Cards headless><Skeleton avatar paragraph={{ rows: 10 }} active /></Cards>}>
                          <AllContacts />
                        </Suspense>
                      } />
                      <Route path="all/:id" element={
                        <Suspense fallback={<Cards headless><Skeleton avatar paragraph={{ rows: 10 }} active /></Cards>}>
                          <AllContacts />
                        </Suspense>
                      } />
                    </Routes>
                  </Scrollbars>
                </Content>
              </Cards>
            </ChatSidebar>
          </Col>
          <Col xxl={17} lg={14} xs={24}>
            <Routes>
              <Route index element={
                <Suspense fallback={<Cards headless><Skeleton avatar paragraph={{ rows: 10 }} active /></Cards>}>
                  <SingleChat />
                </Suspense>
              } />
              <Route path="private/:id" element={
                <Suspense fallback={<Cards headless><Skeleton avatar paragraph={{ rows: 10 }} active /></Cards>}>
                  <SingleChat />
                </Suspense>
              } />
              <Route path="all/:id" element={
                <Suspense fallback={<Cards headless><Skeleton avatar paragraph={{ rows: 10 }} active /></Cards>}>
                  <SingleChat />
                </Suspense>
              } />
              <Route path="group/:id" element={
                <Suspense fallback={<Cards headless><Skeleton avatar paragraph={{ rows: 10 }} active /></Cards>}>
                  <SingleGroup />
                </Suspense>
              } />
            </Routes>
          </Col>
        </Row>
      </Main>
    </>
  );
}

export default ChatApp;
