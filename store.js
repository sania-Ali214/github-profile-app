import { configureStore } from '@reduxjs/toolkit';
import userReducer from './reducers/userReducer';
import { githubApi } from './services/githubApi';

const store = configureStore({
  reducer: {
    user: userReducer,
    [githubApi.reducerPath]: githubApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(githubApi.middleware),
});

export default store;
