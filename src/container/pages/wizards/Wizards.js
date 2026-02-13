import React, { lazy, Suspense } from 'react';
import { Row, Col, Skeleton } from 'antd';
import FeatherIcon from 'feather-icons-react';
import { Routes, Route } from 'react-router-dom';
import { WizardBlock } from './Style';
import { PageHeader } from '../../../components/page-headers/page-headers';
import { Main } from '../../styled';
import { Cards } from '../../../components/cards/frame/cards-frame';
import { Button } from '../../../components/buttons/buttons';
import { ShareButtonPageHeader } from '../../../components/buttons/share-button/share-button';
import { ExportButtonPageHeader } from '../../../components/buttons/export-button/export-button';
import { CalendarButtonPageHeader } from '../../../components/buttons/calendar-button/calendar-button';

const WizardsOne = lazy(() => import('./overview/WizardsOne'));
const WizardsTwo = lazy(() => import('./overview/WizardsTwo'));
const WizardsThree = lazy(() => import('./overview/WizardsThree'));
const WizardsFour = lazy(() => import('./overview/WizardsFour'));
const WizardsFive = lazy(() => import('./overview/WizardsFive'));
const WizardsSix = lazy(() => import('./overview/WizardsSix'));

function Wizards() {
  return (
    <>
      <PageHeader
        title="Wizards"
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
          <Col sm={24} xs={24}>
            <WizardBlock>
              <Cards headless>
                <Row justify="center">
                  <Col xxl={20} xs={24}>
                    <Suspense
                      fallback={
                        <Skeleton paragraph={{ rows: 20 }} active />
                      }
                    >
                      <Routes>
                        <Route path="one" element={<WizardsOne />} />
                        <Route path="two" element={<WizardsTwo />} />
                        <Route path="three" element={<WizardsThree />} />
                        <Route path="four" element={<WizardsFour />} />
                        <Route path="five" element={<WizardsFive />} />
                        <Route path="six" element={<WizardsSix />} />
                      </Routes>
                    </Suspense>
                  </Col>
                </Row>
              </Cards>
            </WizardBlock>
          </Col>
        </Row>
      </Main>
    </>
  );
}

export default Wizards;
