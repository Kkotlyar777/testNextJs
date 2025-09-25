import './globals.sass';

import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';

import { Header } from '@/components/Header/Header';
import { ModalList } from '@/components/modal/ModalList';
import { ReduxProvider } from '@/helpers/Provider';

const roboto = Roboto({
    variable: '--font-roboto',
    subsets: ['latin', 'cyrillic']
});

export const metadata: Metadata = {
    title: 'Test Task Kirill Kotliar'
};

export default function RootLayout({
    children
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang='ru'>
            <body className={`${roboto.variable}`}>
                <ReduxProvider>
                    <Header />
                    <div className='childrenWrapper'>{children}</div>
                    <ModalList />
                </ReduxProvider>
            </body>
        </html>
    );
}
