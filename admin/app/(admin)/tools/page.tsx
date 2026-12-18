'use client';
import { useEffect, useState } from 'react';
import { collection, getDocs, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import Link from 'next/link';
import { db } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/PageHeader';
import { ToolTable } from './components/ToolTable';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { toast } from 'sonner';
import { Plus } from 'lucide-react';
import type { Tool } from '@/lib/types';

export default function ToolsPage() {
  const [tools, setTools] = useState<Tool[]>([]);
  const [loading, setLoading] = useState(true);
  const [toDelete, setToDelete] = useState<Tool | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const snap = await getDocs(collection(db, 'tools'));
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() } as Tool));
      list.sort((a, b) => (a.order || 0) - (b.order || 0));
      setTools(list);
    } catch (e: any) {
      toast.error('Gagal load: ' + e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function handleDelete() {
    if (!toDelete?.id) return;
    setDeleting(true);
    try {
      await deleteDoc(doc(db, 'tools', toDelete.id));
      toast.success('Tool dihapus');
      setToDelete(null);
      load();
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setDeleting(false);
    }
  }

  async function handleToggle(tool: Tool) {
    if (!tool.id) return;
    try {
      await updateDoc(doc(db, 'tools', tool.id), { isActive: !tool.isActive });
      toast.success(tool.isActive ? 'Tool dinonaktifkan' : 'Tool diaktifkan');
      load();
    } catch (e: any) {
      toast.error(e.message);
    }
  }

  return (
    <div>
      <PageHeader
        title="Tools Manager"
        description="Kelola semua tools di NDRATIK"
        action={<Link href="/tools/new"><Button><Plus className="h-4 w-4 mr-2" />Tambah Tool</Button></Link>}
      />
      <ToolTable tools={tools} loading={loading} onDelete={setToDelete} onToggle={handleToggle} />
      <ConfirmDialog
        open={!!toDelete}
        onOpenChange={(o) => !o && setToDelete(null)}
        title="Hapus Tool?"
        description={`Tool "${toDelete?.name}" akan dihapus permanen.`}
        onConfirm={handleDelete}
        loading={deleting}
      />
    </div>
  );
}
