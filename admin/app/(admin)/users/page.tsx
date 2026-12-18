'use client';
import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Badge } from '@/components/ui/badge';
import { PageHeader } from '@/components/PageHeader';
import { DataTable } from '@/components/DataTable';
import { toast } from 'sonner';
import { formatDate } from '@/lib/utils';

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const snap = await getDocs(collection(db, 'users'));
        setUsers(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      } catch (e: any) { toast.error(e.message); } finally { setLoading(false); }
    })();
  }, []);

  return (
    <div>
      <PageHeader title="Users" description="Daftar pengguna NDRATIK" />
      <DataTable data={users} loading={loading} emptyTitle="Belum ada user"
        columns={[
          { key: 'email', header: 'Email' },
          { key: 'displayName', header: 'Nama', render: (u) => u.displayName || '-' },
          { key: 'premium', header: 'Premium', render: (u) => u.premium?.status ? <Badge variant="warning">Premium</Badge> : <Badge variant="secondary">Gratis</Badge> },
          { key: 'createdAt', header: 'Terdaftar', render: (u) => u.createdAt ? formatDate(u.createdAt.toDate?.() || u.createdAt) : '-' },
        ]}
      />
    </div>
  );
}
