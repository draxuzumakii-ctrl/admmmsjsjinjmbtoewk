'use client';
import Link from 'next/link';
import { Edit, Trash2, Eye, EyeOff, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DataTable } from '@/components/DataTable';
import type { Tool } from '@/lib/types';

interface ToolTableProps {
  tools: Tool[];
  loading: boolean;
  onDelete: (tool: Tool) => void;
  onToggle: (tool: Tool) => void;
}

export function ToolTable({ tools, loading, onDelete, onToggle }: ToolTableProps) {
  return (
    <DataTable
      data={tools}
      loading={loading}
      emptyTitle="Belum ada tools"
      emptyDescription="Tambah tools pertama untuk mulai"
      emptyAction={<Link href="/tools/new"><Button>Tambah Tool</Button></Link>}
      columns={[
        { key: 'name', header: 'Nama', render: (t) => (
          <div>
            <div className="font-medium">{t.name}</div>
            <div className="text-xs text-muted-foreground">{t.category}</div>
          </div>
        )},
        { key: 'type', header: 'Tipe', render: (t) => <Badge variant="outline">{t.type}</Badge> },
        { key: 'premium', header: 'Premium', render: (t) => t.isPremium ? <Badge variant="warning"><Crown className="h-3 w-3 mr-1" />Premium</Badge> : <Badge variant="secondary">Gratis</Badge> },
        { key: 'status', header: 'Status', render: (t) => t.isActive ? <Badge variant="success">Aktif</Badge> : <Badge variant="destructive">Nonaktif</Badge> },
        { key: 'order', header: 'Urutan' },
        { key: 'actions', header: 'Aksi', render: (t) => (
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => onToggle(t)} title="Toggle aktif">
              {t.isActive ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            </Button>
            <Link href={`/tools/${t.id}`}><Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button></Link>
            <Button variant="ghost" size="icon" onClick={() => onDelete(t)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
          </div>
        )},
      ]}
    />
  );
}
