'use client';
import { useEffect, useState } from 'react';

import style from '@/app/page.module.sass';
import { MainBtn } from '@/components/MainBtn/MainBtn';

export default function CsrPage() {
    const [post, setPost] = useState<any>(null);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts/1')
            .then(res => res.json())
            .then(setPost);
    }, []);

    return (
        <div className={style.mainPage}>
            <h1>It's CSR Page</h1>
            <div>{post && post.title}</div>
            <MainBtn />
        </div>
    );
}
