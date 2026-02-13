import React from 'react';
import { Row, Col } from 'antd';
import { Aside, Content } from './overview/style';
import Heading from '../../../components/heading/heading';
import topShapeImg from '../../../static/img/auth/topShape.png';
import bottomShapeImg from '../../../static/img/auth/bottomShape.png';
import logoDarkImg from '../../../static/img/Logo_Dark.svg';
import illustrationImg from '../../../static/img/auth/Illustration.png';

const AuthLayout = (WraperContent) => {
  return function () {
    return (
      <Row>
        <Col xxl={8} xl={9} lg={12} md={8} xs={24}>
          <Aside>
            <div className="auth-side-content">
              <img src={topShapeImg} alt="" className="topShape" />
              <img src={bottomShapeImg} alt="" className="bottomShape" />
              <Content>
                <img style={{ width: '150px' }} src={logoDarkImg} alt="" />
                <br />
                <br />
                <Heading as="h1">
                  StrikingDash React <br />
                  Web Application
                </Heading>
                <img
                  className="auth-content-figure"
                  src={illustrationImg}
                  alt=""
                />
              </Content>
            </div>
          </Aside>
        </Col>

        <Col xxl={16} xl={15} lg={12} md={16} xs={24}>
          <WraperContent />
        </Col>
      </Row>
    );
  };
};

export default AuthLayout;
