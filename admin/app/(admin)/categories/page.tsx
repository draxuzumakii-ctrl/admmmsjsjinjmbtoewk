'use client';
import { useEffect, useState } from 'react';
import { collection, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/PageHeader';
import { DataTable } from '@/components/DataTable';
import { toast } from 'sonner';
import { Plus, Trash2 } from 'lucide-react';

export default function CategoriesPage() {
  const [cats, setCats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');

  async function load() {
    setLoading(true);
    try {
      const snap = await getDocs(collection(db, 'categories'));
      setCats(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    } catch (e: any) { toast.error(e.message); } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  async function add() {
    if (!name) return;
    await addDoc(collection(db, 'categories'), { name, icon: 'folder', order: cats.length + 1, isActive: true });
    setName('');
    toast.success('Kategori ditambahkan');
    load();
  }

  async function del(id: string) {
    await deleteDoc(doc(db, 'categories', id));
    toast.success('Dihapus');
    load();
  }

  return (
    <div>
      <PageHeader title="Categories" description="Kelola kategori tools" />
      <div className="flex gap-2 mb-4">
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama kategori" className="max-w-xs" />
        <Button onClick={add}><Plus className="h-4 w-4 mr-2" />Tambah</Button>
      </div>
      <DataTable data={cats} loading={loading} emptyTitle="Belum ada kategori"
        columns={[
          { key: 'name', header: 'Nama' },
          { key: 'order', header: 'Urutan' },
          { key: 'actions', header: 'Aksi', render: (c) => (
            <Button variant="ghost" size="icon" onClick={() => del(c.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
          )},
        ]}
      />
    </div>
  );
}
