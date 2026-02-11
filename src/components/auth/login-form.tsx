'use client';

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import { login } from "@/app/actions";
import { useFormStatus } from 'react-dom';
import { useRouter } from 'next/navigation';
import { useEffect, useActionState } from 'react';

export default function LoginForm() {
    const router = useRouter();
    const [state, formAction] = useActionState(login, undefined);

    useEffect(() => {
        if (state?.success) {
            router.push('/');
        }
    }, [state, router]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm">
        <CardHeader className="items-center text-center">
          <Image
            src="https://storage.googleapis.com/studiopanda-assets/Cattle-Health-360-Logo.png"
            alt="Cattle Health 360 Logo"
            width={250}
            height={60}
            className="mx-auto mb-4 h-auto w-auto"
          />
          <CardTitle className="text-2xl">Login</CardTitle>
          <CardDescription>Click the button below to access the dashboard.</CardDescription>
        </CardHeader>
        <form action={formAction}>
            <CardContent>
                 <LoginButton />
            </CardContent>
        </form>
      </Card>
    </div>
  );
}

function LoginButton() {
    const { pending } = useFormStatus();
    return (
        <Button className="w-full" type="submit" aria-disabled={pending}>
            {pending ? "Logging in..." : "Login"}
        </Button>
    );
}
