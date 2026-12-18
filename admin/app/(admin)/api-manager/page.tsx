'use client';
import { useEffect, useState } from 'react';
import { collection, getDocs, addDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { PageHeader } from '@/components/PageHeader';
import { DataTable } from '@/components/DataTable';
import { Card, CardContent } from '@/components/ui/card';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { toast } from 'sonner';
import { Plus, Trash2, TestTube } from 'lucide-react';

export default function ApiManagerPage() {
  const [apis, setApis] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: '', provider: '', baseUrl: '', secretRef: '' });
  const [toDelete, setToDelete] = useState<any>(null);
  const [deleting, setDeleting] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const snap = await getDocs(collection(db, 'apis'));
      setApis(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    } catch (e: any) { toast.error(e.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  async function add() {
    if (!form.name || !form.baseUrl) { toast.error('Nama dan Base URL wajib'); return; }
    try {
      await addDoc(collection(db, 'apis'), { ...form, status: 'active', endpoints: [], createdAt: serverTimestamp() });
      toast.success('API ditambahkan');
      setForm({ name: '', provider: '', baseUrl: '', secretRef: '' });
      load();
    } catch (e: any) { toast.error(e.message); }
  }

  async function handleDelete() {
    if (!toDelete?.id) return;
    setDeleting(true);
    try {
      await deleteDoc(doc(db, 'apis', toDelete.id));
      toast.success('Dihapus');
      setToDelete(null);
      load();
    } catch (e: any) { toast.error(e.message); }
    finally { setDeleting(false); }
  }

  function testApi(api: any) {
    toast.info(`Test API ${api.name} — buka di tab baru`);
    window.open(api.baseUrl, '_blank');
  }

  return (
    <div>
      <PageHeader title="API Manager" description="Kelola semua API eksternal" />
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div><Label>Nama</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="TikTok API" /></div>
            <div><Label>Provider</Label><Input value={form.provider} onChange={(e) => setForm({ ...form, provider: e.target.value })} placeholder="TikTok" /></div>
            <div><Label>Base URL</Label><Input value={form.baseUrl} onChange={(e) => setForm({ ...form, baseUrl: e.target.value })} placeholder="https://api.example.com" /></div>
            <div><Label>Secret Ref</Label><Input value={form.secretRef} onChange={(e) => setForm({ ...form, secretRef: e.target.value })} placeholder="tiktok_api_key" /></div>
          </div>
          <Button className="mt-3" onClick={add}><Plus className="h-4 w-4 mr-2" />Tambah API</Button>
        </CardContent>
      </Card>
      <DataTable
        data={apis} loading={loading}
        emptyTitle="Belum ada API"
        columns={[
          { key: 'name', header: 'Nama' },
          { key: 'provider', header: 'Provider' },
          { key: 'baseUrl', header: 'Base URL' },
          { key: 'status', header: 'Status', render: (a) => a.status === 'active' ? <Badge variant="success">Aktif</Badge> : <Badge variant="destructive">Nonaktif</Badge> },
          { key: 'actions', header: 'Aksi', render: (a) => (
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" onClick={() => testApi(a)}><TestTube className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" onClick={() => setToDelete(a)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
            </div>
          )},
        ]}
      />
      <ConfirmDialog
        open={!!toDelete} onOpenChange={(o) => !o && setToDelete(null)}
        title="Hapus API?" description={`API "${toDelete?.name}" akan dihapus.`}
        onConfirm={handleDelete} loading={deleting}
      />
    </div>
  );
}
