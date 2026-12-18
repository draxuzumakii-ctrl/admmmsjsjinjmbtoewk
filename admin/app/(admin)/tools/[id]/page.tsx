'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { PageHeader } from '@/components/PageHeader';
import { ToolForm } from '../components/ToolForm';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { toast } from 'sonner';
import type { ToolFormData } from '@/lib/schema';

export default function EditToolPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [initial, setInitial] = useState<Partial<ToolFormData> | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const snap = await getDoc(doc(db, 'tools', id));
        if (!snap.exists()) { toast.error('Tool tidak ditemukan'); router.push('/tools'); return; }
        setInitial(snap.data() as Partial<ToolFormData>);
      } catch (e: any) {
        toast.error(e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [id, router]);

  async function onSubmit(data: ToolFormData) {
    setSaving(true);
    try {
      await updateDoc(doc(db, 'tools', id), { ...data, updatedAt: serverTimestamp() });
      toast.success('Tool berhasil diupdate');
      router.push('/tools');
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <LoadingSpinner className="py-12" size="lg" />;
  return (
    <div>
      <PageHeader title="Edit Tool" description={`Edit tool ${initial?.name || ''}`} />
      {initial && <ToolForm defaultValues={initial} onSubmit={onSubmit} loading={saving} />}
    </div>
  );
}
