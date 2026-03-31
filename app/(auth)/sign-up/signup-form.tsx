'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { signUpDefaultValues } from '@/lib/constants';
import Link from 'next/link';
import { useState, useTransition } from 'react';
import { signUp } from '@/lib/actions/user.actions';
import { useRouter } from 'next/navigation';
import { useSearchParams } from 'next/navigation';
import { signIn } from 'next-auth/react';

const SignUpButton = ({ pending }: { pending: boolean }) => {
    return (
        <Button disabled={ pending } className='w-full' variant='default'>
            { pending ? 'Submitting...' : 'Sign Up' }
        </Button>
    );
};

const SignUpForm = () => {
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
            const result = await signUp(null, formData);

            if (!result?.success) {
                setData({
                    success: false,
                    message: result.message,
                });
                return;
            }

            setData({
                success: true,
                message: '',
            });

            await signIn('credentials', {
                email: formData.get('email'),
                password: formData.get('password'),
                redirect: false,
                callbackUrl,
            });

            router.push(callbackUrl);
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
                    <Label htmlFor='name'>Name</Label>
                    <Input
                        id='name'
                        name='name'
                        required
                        type='text'
                        defaultValue={ signUpDefaultValues.name }
                        autoComplete='name'
                    />
                </div>
                <div>
                    <Label htmlFor='email'>Email</Label>
                    <Input
                        id='email'
                        name='email'
                        required
                        type='email'
                        defaultValue={ signUpDefaultValues.email }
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
                        defaultValue={ signUpDefaultValues.password }
                        autoComplete='current-password'
                    />
                </div>
                <div>
                    <Label htmlFor='confirmPassword'>Confirm Password</Label>
                    <Input
                        id='confirmPassword'
                        name='confirmPassword'
                        required
                        type='password'
                        defaultValue={ signUpDefaultValues.confirmPassword }
                        autoComplete='current-password'
                    />
                </div>
                <div>
                    <SignUpButton pending={ pending } />
                </div>

                {
                    data && !data.success && (
                        <div className='text-center text-destructive'>{ data.message }</div>
                    )
                }

                <div className='text-sm text-center text-muted-foreground'>
                    Already have an account?{ ' ' }
                    <Link
                        target='_self'
                        className='link'
                        href={ `/sign-in?callbackUrl=${callbackUrl}` }
                    >
                        Sign In
                    </Link>
                </div>
            </div>
        </form>
    );
};

export default SignUpForm;
