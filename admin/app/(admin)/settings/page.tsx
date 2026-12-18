'use client';
import { PageHeader } from '@/components/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
export default function SettingsPage() {
  return (
    <div>
      <PageHeader title="Settings" description="Pengaturan sistem" />
      <Card>
        <CardHeader><CardTitle>System Info</CardTitle></CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">NDRATIK Admin Panel v1.0.0</p>
          <p className="text-sm text-muted-foreground mt-1">Developed by NdraaStudio × Ryedz.id</p>
        </CardContent>
      </Card>
    </div>
  );
}
