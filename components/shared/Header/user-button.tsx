import Link from 'next/link';
import { auth } from '@/auth';
import { Button } from '@/components/ui/button';
import UserMenu from './user-menu';

const UserButton = async () => {
    const session = await auth();
    if (!session)
        return (
            <Link href='/sign-in'>
                <Button>Sign In</Button>
            </Link>
        );

    return <UserMenu email={ session.user?.email } name={ session.user?.name } />
};

export default UserButton
