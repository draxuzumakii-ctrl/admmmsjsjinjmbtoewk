'use client';
import { useState } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';

export default function ConfigPublishPage() {
  const [loading, setLoading] = useState(false);

  async function publish() {
    setLoading(true);
    try {
      await setDoc(doc(db, 'config', 'publish'), { publishedAt: Date.now(), version: '1.0.0' });
      toast.success('Config dipublish');
    } catch (e: any) { toast.error(e.message); } finally { setLoading(false); }
  }

  return (
    <div>
      <PageHeader title="Config Publish" description="Publish config ke aplikasi" />
      <Card>
        <CardContent className="pt-6">
          <p className="text-sm text-muted-foreground mb-4">Klik tombol di bawah untuk push config terbaru ke aplikasi.</p>
          <Button onClick={publish} disabled={loading}>{loading ? 'Publishing...' : 'Publish Sekarang'}</Button>
        </CardContent>
      </Card>
    </div>
  );
}
