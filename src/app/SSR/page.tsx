import style from '@/app/page.module.sass';
import { MainBtn } from '@/components/MainBtn/MainBtn';
export const dynamic = 'force-dynamic';

export default async function SsrPage() {
    const data = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
        cache: 'no-store'
    }).then(res => res.json());
    return (
        <div className={style.mainPage}>
            <h1>It's SSR Page</h1>
            <div>{data.title}</div>
            <MainBtn />
        </div>
    );
}
