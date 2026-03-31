'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { signInDefaultValues } from '@/lib/constants';
import Link from 'next/link';
import { useState, useTransition } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useSearchParams } from 'next/navigation';

const SignInButton = ({ pending }: { pending: boolean }) => {
    return (
        <Button disabled={ pending } className='w-full' variant='default'>
            { pending ? 'Signing In...' : 'Sign In with credentials' }
        </Button>
    );
};

const CredentialsSignInForm = () => {
    const searchParams = useSearchParams();
    const callbackUrl = searchParams.get('callbackUrl') || '/';
    const router = useRouter();
    const [ pending, startTransition ] = useTransition();
    const [ data, setData ] = useState({
        message: '',
        success: false,
    });

    const onSubmit = (formData: FormData) => {
        startTransition(async () => {
            const result = await signIn('credentials', {
                email: formData.get('email'),
                password: formData.get('password'),
                redirect: false,
                callbackUrl: callbackUrl,
            });

            if (result?.error) {
                setData({
                    success: false,
                    message: 'Invalid email or password',
                });
                return;
            }

            setData({
                success: true,
                message: '',
            });
            router.push(result?.url ?? '/');
            router.refresh();
        });
    };

    return (
        <form
            action={ (formData) => onSubmit(formData) }
        >
            <input type='hidden' name='callbackUrl' value={ callbackUrl } />
            <div className='space-y-6'>
                <div>
                    <Label htmlFor='email'>Email</Label>
                    <Input
                        id='email'
                        name='email'
                        required
                        type='email'
                        defaultValue={ signInDefaultValues.email }
                        autoComplete='email'
                    />
                </div>
                <div>
                    <Label htmlFor='password'>Password</Label>
                    <Input
                        id='password'
                        name='password'
                        required
                        type='password'
                        defaultValue={ signInDefaultValues.password }
                        autoComplete='current-password'
                    />
                </div>
                <div>
                    <SignInButton pending={ pending } />
                </div>

                {
                    data && !data.success && (
                        <div className='text-center text-destructive'>{ data.message }</div>
                    )
                }

                <div className='text-sm text-center text-muted-foreground'>
                    Don&apos;t have an account?{ ' ' }
                    <Link target='_self' className='link' href='/sign-up'>
                        Sign Up
                    </Link>
                </div>
            </div>
        </form>
    );
};

export default CredentialsSignInForm;
