import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import LoginForm from '@/components/auth/login-form';

export default function LoginPage() {
    const cookieStore = cookies();
    const session = cookieStore.get('session');

    if (session) {
        redirect('/');
    }

    return <LoginForm />;
}
