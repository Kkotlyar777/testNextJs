import Link from 'next/link';

import { NAVIGATEBTN } from '@/config/config';

import style from './Header.module.sass';

export const Header = () => {
    return (
        <header className={style.headerWrapper}>
            <ul>
                {NAVIGATEBTN.map(el => (
                    <li key={el.title}>
                        <Link href={el.url}>{el.title}</Link>
                    </li>
                ))}
            </ul>
        </header>
    );
};
