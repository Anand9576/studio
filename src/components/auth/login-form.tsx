'use client';

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import { login } from "@/app/actions";
import { useFormState, useFormStatus } from 'react-dom';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function LoginForm() {
    const router = useRouter();
    const [state, formAction] = useFormState(login, undefined);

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
          <CardDescription>Enter your credentials to access the dashboard.</CardDescription>
        </CardHeader>
        <form action={formAction}>
            <CardContent className="grid gap-4">
            <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" placeholder="manager@farm.com" required defaultValue="manager@farm.com" />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" name="password" type="password" required defaultValue="password" />
            </div>
            {state?.error && <p className="text-sm font-medium text-destructive">{state.error}</p>}
            </CardContent>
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
