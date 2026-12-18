'use client';
import { useEffect, useState } from 'react';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/PageHeader';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

export default function HomeBuilderPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [sections, setSections] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const snap = await getDoc(doc(db, 'config', 'home'));
        if (snap.exists()) setSections(snap.data().sections || []);
      } catch (e: any) { toast.error(e.message); }
      finally { setLoading(false); }
    })();
  }, []);

  async function save() {
    setSaving(true);
    try {
      await setDoc(doc(db, 'config', 'home'), { sections, version: '1.0.0', publishedAt: Date.now() });
      toast.success('Home config disimpan');
    } catch (e: any) { toast.error(e.message); }
    finally { setSaving(false); }
  }

  function addSection(type: string) {
    setSections([...sections, {
      id: `sec-${Date.now()}`, type, order: sections.length + 1,
      visible: true, data: { title: 'Section Baru', text: '', toolIds: [] },
    }]);
  }

  function updateSection(idx: number, patch: any) {
    setSections(sections.map((s, i) => i === idx ? { ...s, ...patch } : s));
  }

  if (loading) return <LoadingSpinner className="py-12" size="lg" />;

  return (
    <div>
      <PageHeader title="Home Builder" description="Atur section di Beranda"
        action={<Button onClick={save} disabled={saving}>{saving ? 'Menyimpan...' : 'Publish'}</Button>} />
      <div className="space-y-4">
        {sections.map((sec, idx) => (
          <Card key={sec.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">{sec.type} — #{sec.order}</CardTitle>
                <div className="flex items-center gap-3">
                  <Switch checked={sec.visible} onCheckedChange={(v) => updateSection(idx, { visible: v })} />
                  <Button variant="ghost" size="sm" onClick={() => setSections(sections.filter((_, i) => i !== idx))}>Hapus</Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <Label>Judul</Label>
                <Input value={sec.data?.title || ''} onChange={(e) => updateSection(idx, { data: { ...sec.data, title: e.target.value } })} />
              </div>
              <div>
                <Label>Teks / Konten</Label>
                <Textarea value={sec.data?.text || ''} onChange={(e) => updateSection(idx, { data: { ...sec.data, text: e.target.value } })} />
              </div>
            </CardContent>
          </Card>
        ))}
        <div className="flex gap-2 flex-wrap">
          {['banner', 'text', 'popular_tools', 'new_tools', 'announcement', 'quick_access'].map((t) => (
            <Button key={t} variant="outline" size="sm" onClick={() => addSection(t)}>+ {t}</Button>
          ))}
        </div>
      </div>
    </div>
  );
}
