'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { PageHeader } from '@/components/PageHeader';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

export default function UserDetailPage() {
  const params = useParams();
  const uid = params.uid as string;
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    (async () => {
      try {
        const snap = await getDoc(doc(db, 'users', uid));
        if (snap.exists()) setUser({ id: snap.id, ...snap.data() });
      } catch (e: any) { toast.error(e.message); }
      finally { setLoading(false); }
    })();
  }, [uid]);

  if (loading) return <LoadingSpinner className="py-12" size="lg" />;
  if (!user) return <div>User tidak ditemukan</div>;

  return (
    <div>
      <PageHeader title="Detail User" description={user.email} />
      <Card>
        <CardContent className="pt-6 space-y-2">
          <div><strong>Email:</strong> {user.email || '-'}</div>
          <div><strong>Nama:</strong> {user.displayName || '-'}</div>
          <div><strong>Status:</strong> {user.premium?.status ? <Badge variant="warning">Premium</Badge> : <Badge variant="secondary">Gratis</Badge>}</div>
          <div><strong>UID:</strong> {uid}</div>
        </CardContent>
      </Card>
    </div>
  );
}
