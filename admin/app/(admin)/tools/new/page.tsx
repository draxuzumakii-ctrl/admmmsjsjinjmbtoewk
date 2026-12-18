'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { PageHeader } from '@/components/PageHeader';
import { ToolForm } from '../components/ToolForm';
import { toast } from 'sonner';
import type { ToolFormData } from '@/lib/schema';

export default function NewToolPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function onSubmit(data: ToolFormData) {
    setLoading(true);
    try {
      await addDoc(collection(db, 'tools'), { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
      toast.success('Tool berhasil ditambahkan');
      router.push('/tools');
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <PageHeader title="Tambah Tool" description="Buat tool baru" />
      <ToolForm onSubmit={onSubmit} loading={loading} />
    </div>
  );
}
