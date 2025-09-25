'use client';
import { createSlice } from '@reduxjs/toolkit';
interface States {
    isOpenModal: boolean;
}

const initialState: States = { isOpenModal: false };

export const modalSlice = createSlice({
    name: 'modal',
    initialState,
    reducers: {
        SetIsOpenModal(state) {
            state.isOpenModal = !state.isOpenModal;
        }
    }
});

export default modalSlice.reducer;
