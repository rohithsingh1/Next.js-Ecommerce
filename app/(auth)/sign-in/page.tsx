import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { APP_NAME } from '@/lib/constants';
import CredentialsSignInForm from './credentials-signin-form';
import { auth } from '@/auth';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
    title: 'Sign In',
};

const SignIn = async (props: {
    searchParams: Promise<{
        callbackUrl: string;
    }>;
}) => {

    const { callbackUrl } = await props.searchParams;

    const session = await auth();

    if (session) {
        return redirect(callbackUrl || '/');
    }

    return (
        <div className='flex min-h-screen w-full items-center justify-center px-4'>
            <Card className='w-full max-w-md'>
                <CardHeader className='flex flex-col items-center space-y-4 text-center'>
                    <Link href='/' className='flex items-center justify-center'>
                        <Image
                            priority={ true }
                            src='/images/logo.svg'
                            width={ 100 }
                            height={ 100 }
                            alt={ `${APP_NAME} logo` }
                        />
                    </Link>
                    <CardTitle>Sign In</CardTitle>
                    <CardDescription>
                        Select a method to sign in to your account
                    </CardDescription>
                </CardHeader>
                <CardContent className='space-y-4'>
                    <CredentialsSignInForm />
                </CardContent>
            </Card>
        </div>
    );
};

export default SignIn;
