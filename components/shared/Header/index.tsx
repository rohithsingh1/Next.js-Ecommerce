import Image from 'next/image';
import Link from 'next/link';
import { APP_NAME } from '@/lib/constants';
import Menu from './menu';

const Header = () => {
    return (
        <header className='w-full border-b'>
            <div className='mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8'>
                <div className='flex items-center'>
                    <Link href='/' className='flex items-center'>
                        <Image
                            priority={ true }
                            src='/images/logo.svg'
                            width={ 48 }
                            height={ 48 }
                            alt={ `${APP_NAME} logo` }
                        />
                        <span className='ml-3 text-2xl font-bold'>
                            { APP_NAME }
                        </span>
                    </Link>
                </div>
                <Menu />
            </div>
        </header>
    );
};

export default Header;
