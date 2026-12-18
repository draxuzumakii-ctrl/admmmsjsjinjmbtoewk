'use client';
import { useEffect, useState } from 'react';
import { collection, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { PageHeader } from '@/components/PageHeader';
import { DataTable } from '@/components/DataTable';
import { toast } from 'sonner';
import { Plus, Trash2 } from 'lucide-react';

export default function AnnouncementsPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ title: '', body: '' });

  async function load() {
    setLoading(true);
    try {
      const snap = await getDocs(collection(db, 'announcements'));
      setItems(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    } catch (e: any) { toast.error(e.message); } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  async function add() {
    if (!form.title || !form.body) return;
    await addDoc(collection(db, 'announcements'), { ...form, type: 'info', isActive: true, createdAt: Date.now() });
    setForm({ title: '', body: '' });
    toast.success('Pengumuman ditambahkan');
    load();
  }

  async function del(id: string) {
    await deleteDoc(doc(db, 'announcements', id));
    toast.success('Dihapus');
    load();
  }

  return (
    <div>
      <PageHeader title="Announcements" description="Kelola pengumuman" />
      <div className="space-y-2 mb-4">
        <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Judul" />
        <Textarea value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} placeholder="Isi pengumuman" />
        <Button onClick={add}><Plus className="h-4 w-4 mr-2" />Tambah</Button>
      </div>
      <DataTable data={items} loading={loading} emptyTitle="Belum ada pengumuman"
        columns={[
          { key: 'title', header: 'Judul' },
          { key: 'body', header: 'Isi' },
          { key: 'actions', header: 'Aksi', render: (a) => (
            <Button variant="ghost" size="icon" onClick={() => del(a.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
          )},
        ]}
      />
    </div>
  );
}
