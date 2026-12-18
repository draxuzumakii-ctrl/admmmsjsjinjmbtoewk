'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';

export default function NewApiPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ name: '', provider: '', baseUrl: '', secretRef: '' });

  async function save() {
    if (!form.name || !form.baseUrl) { toast.error('Nama dan Base URL wajib'); return; }
    setSaving(true);
    try {
      await addDoc(collection(db, 'apis'), { ...form, status: 'active', endpoints: [], createdAt: serverTimestamp() });
      toast.success('API ditambahkan');
      router.push('/api-manager');
    } catch (e: any) { toast.error(e.message); }
    finally { setSaving(false); }
  }

  return (
    <div>
      <PageHeader title="Tambah API" description="Tambah API baru" />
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
