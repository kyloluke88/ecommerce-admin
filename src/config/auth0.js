import logoDark from '../static/img/Logo_Dark.svg';

export const auth0options = {
  theme: {
    logo: logoDark,
    primaryColor: '#5F63F2',
    labeledSubmitButton: true,
  },
  avatar: null,
  rememberLastLogin: false,
  auth: {
    redirect: false,
  },
  languageDictionary: {
    title: 'Sign in with Auth0',
  },
  popupOptions: { width: 460, height: 506, left: 200, top: 300 },
};
