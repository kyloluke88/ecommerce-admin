import React, { useEffect, useState } from 'react';
import { Provider, useSelector, shallowEqual } from 'react-redux';
import { ThemeProvider } from 'styled-components';
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import { ConfigProvider, theme as antdTheme } from 'antd';
import store from './redux/store';
import Admin from './routes/admin';
import Auth from './routes/auth';
import './static/css/style.css';
import config from './config/config';
import ProtectedRoute from './components/utilities/protectedRoute';
import 'antd/dist/reset.css';
import './config/chart'; // Import Chart.js registration early

const { theme } = config;

function ProviderConfig() {
  const { rtl, isLoggedIn, topMenu, darkMode } = useSelector((state) => {
    return {
      darkMode: state.ChangeLayoutMode.data,
      rtl: state.ChangeLayoutMode.rtlData,
      topMenu: state.ChangeLayoutMode.topMenu,
      isLoggedIn: state.auth.login,
    };
  }, shallowEqual);

  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    let unmounted = false;
    if (!unmounted) {
      setPath(window.location.pathname);
    }
    // eslint-disable-next-line no-return-assign
    return () => (unmounted = true);
  }, [setPath]);

  // Comprehensive Antd v5 theme configuration with dark mode support
  const antdThemeConfig = {
    algorithm: darkMode ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
    token: {
      // Primary colors
      colorPrimary: theme['primary-color'],
      colorSuccess: theme['success-color'],
      colorWarning: theme['warning-color'],
      colorError: theme['error-color'],
      colorInfo: theme['info-color'],
      
      // Text colors
      colorText: theme['text-color'],
      colorTextSecondary: theme['text-color-secondary'],
      colorTextTertiary: theme['gray-color'],
      colorTextQuaternary: theme['light-color'],
      
      // Background colors
      colorBgContainer: theme['card-background'],
      colorBgLayout: theme['layout-body-background'],
      colorBgElevated: theme['card-background'],
      colorBgSpotlight: theme['bg-color-light'],
      
      // Border colors
      colorBorder: theme['border-color-base'],
      colorBorderSecondary: theme['border-color-light'],
      colorBorderTertiary: theme['border-color-normal'],
      
      // Fill colors
      colorFill: theme['bg-color-light'],
      colorFillSecondary: theme['bg-color-light'],
      colorFillTertiary: theme['bg-color-normal'],
      colorFillQuaternary: theme['bg-color-deep'],
      
      // Typography
      fontFamily: theme['font-family'],
      fontSize: parseInt(theme['font-size-base'].replace('px', '')),
      fontSizeHeading1: 38,
      fontSizeHeading2: 30,
      fontSizeHeading3: 24,
      fontSizeHeading4: 20,
      fontSizeHeading5: 16,
      fontSizeLG: 16,
      fontSizeSM: 12,
      fontSizeXL: 20,
      
      // Border radius
      borderRadius: parseInt(theme['border-radius-base'].replace('px', '')),
      borderRadiusLG: parseInt(theme['card-radius'].replace('px', '')),
      borderRadiusSM: 2,
      borderRadiusXS: 1,
      
      // Spacing
      padding: 16,
      paddingLG: 24,
      paddingSM: 12,
      paddingXS: 8,
      margin: 16,
      marginLG: 24,
      marginSM: 12,
      marginXS: 8,
      
      // Control heights
      controlHeight: parseInt(theme['input-height-base'].replace('px', '')),
      controlHeightSM: parseInt(theme['input-height-sm'].replace('px', '')),
      controlHeightLG: parseInt(theme['input-height-lg'].replace('px', '')),
      
      // Box shadows
      boxShadow: theme['box-shadow-base'],
      boxShadowSecondary: theme['card-shadow'],
      
      // Link colors
      colorLink: theme['link-color'],
      colorLinkHover: theme['link-hover'],
      colorLinkActive: theme['primary-color'],
    },
    components: {
      Button: {
        controlHeight: parseInt(theme['btn-height-large'].replace('px', '')),
        controlHeightSM: parseInt(theme['btn-height-small'].replace('px', '')),
        controlHeightXS: parseInt(theme['btn-height-extra-small'].replace('px', '')),
        colorPrimary: theme['primary-color'],
        colorPrimaryHover: theme['primary-hover'],
        colorText: theme['btn-default-color'],
        borderRadius: parseInt(theme['border-radius-base'].replace('px', '')),
        fontWeight: 500,
      },
      Card: {
        borderRadiusLG: parseInt(theme['card-radius'].replace('px', '')),
        boxShadow: theme['card-shadow'],
        colorBgContainer: theme['card-background'],
        colorBorderSecondary: theme['border-color-light'],
        paddingLG: parseInt(theme['card-padding-base'].replace('px', '')),
        headerBg: theme['card-head-background'],
      },
      Input: {
        controlHeight: parseInt(theme['input-height-base'].replace('px', '')),
        controlHeightSM: parseInt(theme['input-height-sm'].replace('px', '')),
        controlHeightLG: parseInt(theme['input-height-lg'].replace('px', '')),
        colorBorder: theme['input-border-color'],
        colorText: theme['text-color'],
        colorTextPlaceholder: theme['light-color'],
        borderRadius: parseInt(theme['border-radius-base'].replace('px', '')),
      },
      Layout: {
        bodyBg: theme['layout-body-background'],
        headerBg: theme['layout-header-background'],
        footerBg: theme['layout-footer-background'],
        siderBg: theme['layout-sider-background'],
        headerHeight: parseInt(theme['layout-header-height'].replace('px', '')),
        headerPadding: theme['layout-header-padding'],
        footerPadding: theme['layout-footer-padding'],
      },
      Pagination: {
        colorPrimary: theme['primary-color'],
        colorText: theme['text-color-secondary'],
        colorBgContainer: theme['card-background'],
        colorBorder: theme['border-color-light'],
        borderRadius: parseInt(theme['border-radius-base'].replace('px', '')),
      },
      Select: {
        colorBorder: theme['border-color-normal'],
        colorText: theme['text-color'],
        colorBgContainer: theme['card-background'],
        colorTextPlaceholder: theme['light-color'],
        borderRadius: parseInt(theme['border-radius-base'].replace('px', '')),
      },
      Table: {
        colorBgContainer: theme['card-background'],
        colorBorderSecondary: theme['border-color-light'],
        colorText: theme['text-color'],
        colorTextHeading: theme['text-color'],
        borderRadius: parseInt(theme['border-radius-base'].replace('px', '')),
        headerBg: theme['card-background'],
      },
      Menu: {
        colorBgContainer: theme['card-background'],
        colorText: theme['text-color'],
        colorTextSecondary: theme['text-color-secondary'],
        colorPrimary: theme['primary-color'],
        itemBg: theme['card-background'],
        itemSelectedBg: `${theme['primary-color']}10`, // Light primary background for selected item
        itemHoverBg: theme['bg-color-light'],
        itemColor: theme['text-color'],
        itemSelectedColor: theme['primary-color'],
        itemHoverColor: theme['primary-color'],
        borderRadius: parseInt(theme['border-radius-base'].replace('px', '')),
      },
      Dropdown: {
        colorBgElevated: theme['card-background'],
        colorText: theme['text-color'],
        borderRadius: parseInt(theme['border-radius-base'].replace('px', '')),
        boxShadow: theme['box-shadow-base'],
      },
      Modal: {
        colorBgElevated: theme['card-background'],
        colorText: theme['text-color'],
        borderRadius: parseInt(theme['border-radius-base'].replace('px', '')),
        boxShadow: theme['box-shadow-base'],
      },
      Drawer: {
        colorBgElevated: theme['card-background'],
        colorText: theme['text-color'],
        borderRadius: parseInt(theme['border-radius-base'].replace('px', '')),
      },
      Alert: {
        colorSuccess: theme['success-color'],
        colorWarning: theme['warning-color'],
        colorError: theme['error-color'],
        colorInfo: theme['info-color'],
        borderRadius: parseInt(theme['border-radius-base'].replace('px', '')),
      },
      Tag: {
        colorText: theme['text-color'],
        colorBgContainer: theme['tag-default-bg'],
        borderRadius: parseInt(theme['border-radius-base'].replace('px', '')),
        fontSize: parseInt(theme['tag-font-size'].replace('px', '')),
      },
      Switch: {
        colorPrimary: theme['primary-color'],
        colorPrimaryHover: theme['primary-hover'],
        borderRadius: parseInt(theme['border-radius-base'].replace('px', '')),
      },
      Slider: {
        colorPrimary: theme['primary-color'],
        colorPrimaryHover: theme['primary-hover'],
        trackBg: theme['slider-track-background-color'],
        railBg: theme['slider-rail-background-color'],
        handleColor: theme['slider-handle-color'],
      },
      Rate: {
        colorFill: theme['rate-star-color'],
        fontSize: parseInt(theme['rate-star-size'].replace('px', '')),
      },
      Tabs: {
        colorPrimary: theme['primary-color'],
        colorText: theme['text-color'],
        colorTextSecondary: theme['text-color-secondary'],
        colorBorderSecondary: theme['border-color-light'],
      },
      Breadcrumb: {
        colorText: theme['text-color'],
        colorTextDescription: theme['text-color-secondary'],
        colorPrimary: theme['primary-color'],
      },
      Steps: {
        colorPrimary: theme['primary-color'],
        colorText: theme['text-color'],
        colorTextDescription: theme['text-color-secondary'],
        colorBorder: theme['border-color-light'],
      },
      Progress: {
        colorPrimary: theme['primary-color'],
        colorSuccess: theme['success-color'],
        colorWarning: theme['warning-color'],
        colorError: theme['error-color'],
      },
      Skeleton: {
        colorFill: theme['skeleton-color'],
        colorFillContent: theme['border-color-light'],
      },
    },
  };

  return (
    <ConfigProvider 
      direction={rtl ? 'rtl' : 'ltr'}
      theme={antdThemeConfig}
    >
      <ThemeProvider theme={{ ...theme, rtl, topMenu, darkMode }}>
        <Router 
          basename={process.env.PUBLIC_URL}
          future={{
            v7_relativeSplatPath: true,
            v7_startTransition: true,
            v7_fetcherPersist: true,
            v7_normalizeFormMethod: true,
            v7_partialHydration: true,
            v7_skipActionErrorRevalidation: true,
          }}
        >
          <Routes>
            {!isLoggedIn ? (
              <>
                <Route path="/admin/*" element={<Auth />} />
                <Route path="*" element={<Navigate to="/admin" replace />} />
              </>
            ) : (
              <Route path="/admin/*" element={<ProtectedRoute><Admin /></ProtectedRoute>} />
            )}
            {isLoggedIn && (path === process.env.PUBLIC_URL || path === `${process.env.PUBLIC_URL}/`) && (
              <Route path="/" element={<Navigate to="/admin" replace />} />
            )}
          </Routes>
        </Router>
      </ThemeProvider>
    </ConfigProvider>
  );
}

function App() {
  return (
    <Provider store={store}>
      <ProviderConfig />
    </Provider>
  );
}

export default App;
