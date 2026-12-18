'use client';
import { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import { onAuthChange } from '@/lib/auth';

export function AdminHeader() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsub = onAuthChange(setUser);
    return () => unsub();
  }, []);

  return (
    <header className="h-16 border-b bg-card flex items-center justify-between px-6">
      <div className="text-sm text-muted-foreground">
        Admin Panel — NDRATIK
      </div>
      <div className="flex items-center gap-3">
        <div className="text-sm">
          <div className="font-medium">{user?.displayName || user?.email || 'Admin'}</div>
          <div className="text-xs text-muted-foreground">{user?.email}</div>
        </div>
        {user?.photoURL ? (
          <img src={user.photoURL} alt="" className="h-9 w-9 rounded-full" />
        ) : (
          <div className="h-9 w-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
            {(user?.email?.[0] || 'A').toUpperCase()}
          </div>
        )}
      </div>
    </header>
  );
}
