'use client';
import { useRef } from 'react';

import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import useClickOutside from '@/hooks/useClickOutside';
import { modalSlice } from '@/redux/slice/modalSlice';

import style from './MainModal.module.sass';

export const MainModal = () => {
    const { isOpenModal } = useAppSelector(state => state.modalSlice);
    const dispatch = useAppDispatch();
    const { SetIsOpenModal } = modalSlice.actions;
    const ref = useRef<HTMLFormElement | null>(null);
    useClickOutside(ref, () => dispatch(SetIsOpenModal()));

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);
        try {
            const res = await fetch('/api', {
                method: 'POST',
                body: formData
            });
            const data = await res.json();
            alert(
                `Сервер принял текст: ${data.text} и файл ${
                    data.file && data.file.name
                }`
            );
            dispatch(SetIsOpenModal());
        } catch (err) {
            console.error(err);
            alert('Ошибка отправки запроса');
        }
    };

    const handleWebSocket = () => {
        const socket = new WebSocket('ws://localhost:3001');
        socket.onopen = () => {
            socket.send(
                JSON.stringify({ msg: 'Тестовое сообщение по web socket' })
            );
        };

        socket.onmessage = event => {
            console.log('WS message:', event.data);
        };
    };

    return (
        <>
            {isOpenModal && (
                <div className={style.modalWrapper}>
                    <form
                        className={style.mainModalForm}
                        ref={ref}
                        onSubmit={handleSubmit}
                    >
                        <input
                            type='text'
                            name='text'
                            placeholder='write text here'
                        />
                        <input type='file' name='file' />
                        <div className={style.submitBtnsWrapper}>
                            <button type='submit'>Send POST request</button>
                            <button type='button' onClick={handleWebSocket}>
                                Send WebSocket request
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </>
    );
};
