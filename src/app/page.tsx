import style from '@/app/page.module.sass';
import { MainBtn } from '@/components/MainBtn/MainBtn';
export const dynamic = 'force-static';

export default async function SsgPage() {
    const data = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
        cache: 'force-cache'
    }).then(res => res.json());
    return (
        <div className={style.mainPage}>
            <h1>It's SSG Page</h1>
            <div>{data.title}</div>
            <MainBtn />
        </div>
    );
}
