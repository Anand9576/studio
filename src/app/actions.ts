'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

type State = {
    success?: boolean;
    error?: string;
} | undefined;

export async function login(prevState: State, formData: FormData): Promise<State> {
    const email = formData.get('email');
    const password = formData.get('password');

    // Mock authentication
    if (email === 'manager@farm.com' && password === 'password') {
        const session = { user: { email: 'manager@farm.com', name: 'Farm Manager' } };
        // In a real app, you'd use a library like `jose` to create a JWT
        cookies().set('session', JSON.stringify(session), {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 60 * 60 * 24 * 7, // One week
            path: '/',
        });
        return { success: true };
    } else {
        return { error: 'Invalid email or password.' };
    }
}

export async function logout() {
    cookies().delete('session');
    redirect('/login');
}
