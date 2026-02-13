import actions from './actions';
import { DataService } from '../../config/dataService/dataService';
import { setItem, removeItem } from '../../utility/localStorageControl';

const { loginBegin, loginSuccess, loginErr, logoutBegin, logoutSuccess, logoutErr } = actions;

const login = ({ login_id, password }) => {
  return async (dispatch) => {
    try {
      dispatch(loginBegin());
      if (!login_id || !password) {
        throw new Error('Missing credentials');
      }
      const response = await DataService.post('/api/auth/signin/using-password', { login_id, password });
      const token = response?.data?.token;
      if (!token) {
        throw new Error('Missing token in response');
      }
      setItem('access_token', token);
      dispatch(loginSuccess(true));
      return true;
    } catch (err) {
      dispatch(loginErr(err));
      return false;
    }
  };
};

const logOut = () => {
  return async (dispatch) => {
    try {
      dispatch(logoutBegin());
      removeItem('access_token');
      dispatch(logoutSuccess(null));
    } catch (err) {
      dispatch(logoutErr(err));
    }
  };
};

export { login, logOut };
