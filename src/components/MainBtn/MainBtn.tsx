'use client';
import { useAppDispatch } from '@/hooks/redux';
import { modalSlice } from '@/redux/slice/modalSlice';

import style from './MainBtn.module.sass';

export const MainBtn = () => {
    const dispatch = useAppDispatch();
    const { SetIsOpenModal } = modalSlice.actions;
    return (
        <div className={style.BtnWrapper}>
            <button onClick={() => dispatch(SetIsOpenModal())}>
                Press to open Modal
            </button>
        </div>
    );
};
