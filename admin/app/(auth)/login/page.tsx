'use client';
import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { signInEmail, signInGoogle, onAuthChange, isAdminUser } from '@/lib/auth';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (params.get('error') === 'not_admin') {
      toast.error('Akun ini bukan admin. Hubungi developer.');
    }
    const unsub = onAuthChange(async (user) => {
      if (user && (await isAdminUser(user.uid))) {
        router.replace('/dashboard');
      }
    });
    return () => unsub();
  }, [params, router]);

  async function handleEmail(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const cred = await signInEmail(email, password);
      const admin = await isAdminUser(cred.user.uid);
      if (!admin) {
        toast.error('Akun ini bukan admin');
        return;
      }
      toast.success('Login berhasil');
      router.replace('/dashboard');
    } catch (err: any) {
      toast.error(err.message || 'Login gagal');
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setLoading(true);
    try {
      const cred = await signInGoogle();
      const admin = await isAdminUser(cred.user.uid);
      if (!admin) {
        toast.error('Akun ini bukan admin');
        return;
      }
      toast.success('Login berhasil');
      router.replace('/dashboard');
    } catch (err: any) {
      toast.error(err.message || 'Login gagal');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto h-12 w-12 rounded-xl bg-primary flex items-center justify-center text-primary-foreground text-2xl font-bold mb-2">
            N
          </div>
          <CardTitle>NDRATIK Admin</CardTitle>
          <CardDescription>Login untuk mengelola aplikasi</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleEmail} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@ndratik.com" required disabled={loading} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required disabled={loading} />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              Login
            </Button>
            <div className="relative">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Atau</span>
              </div>
            </div>
            <Button type="button" variant="outline" className="w-full" onClick={handleGoogle} disabled={loading}>
              Login dengan Google
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
