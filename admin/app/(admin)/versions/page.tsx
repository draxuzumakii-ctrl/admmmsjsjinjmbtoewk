'use client';
import { PageHeader } from '@/components/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
export default function VersionsPage() {
  return (
    <div>
      <PageHeader title="Versions" description="Info versi aplikasi" />
      <Card><CardContent className="pt-6"><p className="text-muted-foreground">Belum ada versi tercatat.</p></CardContent></Card>
    </div>
  );
}
