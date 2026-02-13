import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';
import { theme } from './src/config/theme/themeVariables.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, __dirname, '');
  const basePath = env.VITE_BASE_PATH || '/admin';
  const publicUrl = env.REACT_APP_PUBLIC_URL || '';
  const viteBase = basePath.endsWith('/') ? basePath : `${basePath}/`;
  const apiEndpoint = env.VITE_API_ENDPOINT || env.REACT_APP_API_ENDPOINT || '';
  const apiProxyTarget = env.VITE_API_PROXY_TARGET || 'http://api:8080';
  const auth0Domain = env.VITE_AUTH0_DOMAIN || env.REACT_APP_AUTH0_DOMAIN || '';
  const auth0ClientId = env.VITE_AUTH0_CLIENT_ID || env.REACT_APP_AUTH0_CLIENT_ID || '';

  return {
    plugins: [
      react({
        include: /\.(jsx|js)$/,
      }),
    ],
    base: viteBase,
    define: {
      'process.env.PUBLIC_URL': JSON.stringify(publicUrl),
      'process.env.REACT_APP_API_ENDPOINT': JSON.stringify(apiEndpoint),
      'process.env.REACT_APP_AUTH0_DOMAIN': JSON.stringify(auth0Domain),
      'process.env.REACT_APP_AUTH0_CLIENT_ID': JSON.stringify(auth0ClientId),
      'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development'),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
      extensions: ['.js', '.jsx', '.json'],
    },
    css: {
      preprocessorOptions: {
        less: {
          modifyVars: {
            ...theme,
          },
          javascriptEnabled: true,
        },
      },
    },
    build: {
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks: {
            'react-vendor': ['react', 'react-dom', 'react-router-dom'],
            'antd-vendor': ['antd', '@ant-design/icons'],
            'redux-vendor': ['redux', 'react-redux', 'redux-thunk'],
          },
        },
      },
      chunkSizeWarningLimit: 1000,
    },
    server: {
      port: 5173,
      open: false,
      proxy: {
        '/api': {
          target: apiProxyTarget,
          changeOrigin: true,
        },
        '/create': {
          target: apiProxyTarget,
          changeOrigin: true,
        },
        '/read': {
          target: apiProxyTarget,
          changeOrigin: true,
        },
        '/update': {
          target: apiProxyTarget,
          changeOrigin: true,
        },
        '/delete': {
          target: apiProxyTarget,
          changeOrigin: true,
        },
        '/image-upload': {
          target: apiProxyTarget,
          changeOrigin: true,
        },
      },
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-router-dom', 'antd'],
      esbuildOptions: {
        loader: {
          '.js': 'jsx',
        },
      },
    },
    esbuild: {
      loader: 'jsx',
      include: /src\/.*\.jsx?$/,
      exclude: [],
    },
  };
});
