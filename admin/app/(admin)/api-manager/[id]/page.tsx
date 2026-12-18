'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { PageHeader } from '@/components/PageHeader';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';

export default function EditApiPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ name: '', provider: '', baseUrl: '', secretRef: '' });

  useEffect(() => {
    (async () => {
      try {
        const snap = await getDoc(doc(db, 'apis', id));
        if (!snap.exists()) { toast.error('API tidak ditemukan'); router.push('/api-manager'); return; }
        const d = snap.data();
        setForm({ name: d.name || '', provider: d.provider || '', baseUrl: d.baseUrl || '', secretRef: d.secretRef || '' });
      } catch (e: any) { toast.error(e.message); }
      finally { setLoading(false); }
    })();
  }, [id, router]);

  async function save() {
    setSaving(true);
    try {
      await updateDoc(doc(db, 'apis', id), { ...form, updatedAt: serverTimestamp() });
      toast.success('API diupdate');
      router.push('/api-manager');
    } catch (e: any) { toast.error(e.message); }
    finally { setSaving(false); }
  }

  if (loading) return <LoadingSpinner className="py-12" size="lg" />;

  return (
    <div>
      <PageHeader title="Edit API" description="Edit konfigurasi API" />
      <Card>
        <CardContent className="pt-6 space-y-3">
          <div><Label>Nama</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div><Label>Provider</Label><Input value={form.provider} onChange={(e) => setForm({ ...form, provider: e.target.value })} /></div>
          <div><Label>Base URL</Label><Input value={form.baseUrl} onChange={(e) => setForm({ ...form, baseUrl: e.target.value })} /></div>
          <div><Label>Secret Ref</Label><Input value={form.secretRef} onChange={(e) => setForm({ ...form, secretRef: e.target.value })} /></div>
          <Button onClick={save} disabled={saving}>{saving ? 'Menyimpan...' : 'Simpan'}</Button>
        </CardContent>
      </Card>
    </div>
  );
}
