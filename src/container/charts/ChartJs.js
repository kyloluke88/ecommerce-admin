import React, { Suspense } from 'react';
import { Row, Col, Skeleton } from 'antd';
import Styled from 'styled-components';
import { PageHeader } from '../../components/page-headers/page-headers';
import { Cards } from '../../components/cards/frame/cards-frame';
import { Main } from '../styled';
import {
  ChartjsBarChart,
  ChartjsHorizontalChart,
  ChartjsStackedChart,
  ChartjsLineChart,
  ChartjsAreaChart,
  ChartjsBarChartTransparent,
  ChartjsDonutChart,
  ChartjsPieChart,
} from '../../components/charts/chartjs';
import '../../config/chart'; // Import Chart.js registration

const ChartSkeleton = () => (
  <div style={{ padding: '20px 0' }}>
    <Skeleton active paragraph={{ rows: 4 }} />
  </div>
);

const CircularChartWrapper = Styled.div`
  canvas {
    max-width: 100%;
    height: auto !important;
    max-height: 300px;
    margin: 0 auto;
    display: block;
  }
`;

function ChartJs() {
  return (
    <>
      <PageHeader title="Chart Js" />
      <Main>
        <Row gutter={25}>
          <Col md={12} xs={24}>
            <Cards title="Bar Chart" size="large">
              <Suspense fallback={<ChartSkeleton />}>
                <ChartjsBarChart className="foo" style={{ marginBottom: '20px' }} />
              </Suspense>
            </Cards>

            <Cards title="Stacked Chart" size="large">
              <Suspense fallback={<ChartSkeleton />}>
                <ChartjsStackedChart />
              </Suspense>
            </Cards>

            <Cards title="Area Chart" size="large">
              <Suspense fallback={<ChartSkeleton />}>
                <ChartjsAreaChart />
              </Suspense>
            </Cards>

            <Cards title="Donut Chart" size="large">
              <Suspense fallback={<ChartSkeleton />}>
                <CircularChartWrapper>
                  <ChartjsDonutChart />
                </CircularChartWrapper>
              </Suspense>
            </Cards>
          </Col>
          <Col md={12} xs={24}>
            <Cards title="Horizontal Chart" size="large">
              <Suspense fallback={<ChartSkeleton />}>
                <ChartjsHorizontalChart />
              </Suspense>
            </Cards>

            <Cards title="Line Chart" size="large">
              <Suspense fallback={<ChartSkeleton />}>
                <ChartjsLineChart />
              </Suspense>
            </Cards>

            <Cards title="Transparent Chart" size="large">
              <Suspense fallback={<ChartSkeleton />}>
                <ChartjsBarChartTransparent />
              </Suspense>
            </Cards>

            <Cards title="Pie Chart" size="large">
              <Suspense fallback={<ChartSkeleton />}>
                <CircularChartWrapper>
                  <ChartjsPieChart />
                </CircularChartWrapper>
              </Suspense>
            </Cards>
          </Col>
        </Row>
      </Main>
    </>
  );
}

export default ChartJs;
