'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthChange, isAdminUser } from '@/lib/auth';
import { LoadingSpinner } from '@/components/LoadingSpinner';

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [ok, setOk] = useState(false);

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
      setOk(true);
      setLoading(false);
    });
    return () => unsub();
  }, [router]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!ok) return null;
  return <>{children}</>;
}
