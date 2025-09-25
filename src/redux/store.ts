'use client';
import { combineReducers, configureStore } from '@reduxjs/toolkit';

import modalSlice from './slice/modalSlice';

const rootReducer = combineReducers({
    modalSlice
});

export const setupStore = () => {
    return configureStore({
        reducer: rootReducer
    });
};

export type AppStore = ReturnType<typeof setupStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
