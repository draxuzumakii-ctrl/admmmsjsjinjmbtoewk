'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthChange, isAdminUser } from '@/lib/auth';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const unsub = onAuthChange(async (user) => {
      if (!user) {
        router.replace('/login');
        return;
      }
      const admin = await isAdminUser(user.uid);
      if (!admin) {
        router.replace('/login?error=not_admin');
        return;
      }
      router.replace('/dashboard');
    });
    return () => unsub();
  }, [router]);

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="text-center">
        <div className="text-2xl font-bold">NDRATIK Admin</div>
        <div className="mt-2 text-muted-foreground">Loading...</div>
      </div>
    </div>
  );
}
