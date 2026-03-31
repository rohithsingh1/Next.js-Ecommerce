'use server';

import { signUpFormSchema } from '../validator';
import { hashSync } from 'bcrypt-ts-edge';
import { prisma } from '@/db/prisma';
import { isRedirectError } from 'next/dist/client/components/redirect-error';
// import { signIn } from 'next-auth/react';
import { formatError } from '../utils';


// Register a new user
export async function signUp(prevState: unknown, formData: FormData) {
    try {
        const user = signUpFormSchema.parse({
            name: formData.get('name'),
            email: formData.get('email'),
            confirmPassword: formData.get('confirmPassword'),
            password: formData.get('password'),
        });

        // const plainPassowrd = user.password

        user.password = hashSync(user.password, 10);

        await prisma.user.create({
            data: {
                name: user.name,
                email: user.email,
                password: user.password,
            },
        });

        // await signIn('credentials', {
        //     email: user.email,
        //     password: plainPassowrd,
        //     redirect: false,
        //     callbackUrl: "/"
        // });


        return { success: true, message: 'User created successfully' };
    } catch (error) {
        if (isRedirectError(error)) {
            throw error;
        }

        return {
            success: false,
            message: formatError(error),
        };
    }
}
