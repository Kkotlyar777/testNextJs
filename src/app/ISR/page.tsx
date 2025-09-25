import style from '@/app/page.module.sass';
import { MainBtn } from '@/components/MainBtn/MainBtn';
export const revalidate = 60;

export default async function IsrPage() {
    const data = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
        next: { revalidate: 60 }
    }).then(res => res.json());
    return (
        <div className={style.mainPage}>
            <h1>It's ISR Page</h1>
            <div>{data.title}</div>
            <MainBtn />
        </div>
    );
}
