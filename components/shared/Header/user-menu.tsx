'use client';

import { signOut } from 'next-auth/react';

import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type UserMenuProps = {
    email?: string | null;
    name?: string | null;
};

const UserMenu = ({ email, name }: UserMenuProps) => {
    const firstInitial = name?.charAt(0).toUpperCase() ?? '';

    return (
        <div className='flex items-center gap-2'>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <div className='flex items-center'>
                        <Button
                            variant='ghost'
                            className='relative ml-2 h-8 w-8 rounded-full bg-gray-300'
                        >
                            { firstInitial }
                        </Button>
                    </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent className='w-56' align='end' forceMount>
                    <DropdownMenuLabel className='font-normal'>
                        <div className='flex flex-col space-y-1'>
                            <p className='text-sm font-medium leading-none'>{ name }</p>
                            <p className='text-xs leading-none text-muted-foreground'>
                                { email }
                            </p>
                        </div>
                    </DropdownMenuLabel>

                    <DropdownMenuItem
                        className='mb-1 p-0'
                        onSelect={ async (event) => {
                            event.preventDefault();
                            await signOut({ callbackUrl: '/' });
                        } }
                    >
                        <Button
                            className='h-4 w-full justify-start px-2 py-4'
                            variant='ghost'
                        >
                            Sign Out
                        </Button>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
};

export default UserMenu;
