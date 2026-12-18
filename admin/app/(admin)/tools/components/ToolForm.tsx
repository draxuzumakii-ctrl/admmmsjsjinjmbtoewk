'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toolSchema, type ToolFormData } from '@/lib/schema';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TOOL_CATEGORIES, TOOL_TYPES } from '@/lib/constants';
import { ApiConfigForm } from './ApiConfigForm';
import { UiSchemaForm } from './UiSchemaForm';
import { IconUploader } from './IconUploader';

interface ToolFormProps {
  defaultValues?: Partial<ToolFormData>;
  onSubmit: (data: ToolFormData) => void | Promise<void>;
  loading?: boolean;
}

export function ToolForm({ defaultValues, onSubmit, loading }: ToolFormProps) {
  const form = useForm<ToolFormData>({
    resolver: zodResolver(toolSchema),
    defaultValues: {
      name: '', description: '', iconUrl: '', category: '',
      type: 'api_downloader', isPremium: false, isActive: true, order: 0,
      uiSchema: { inputFields: [], outputType: 'media_url', previewEnabled: false },
      ...defaultValues,
    },
  });

  const { register, handleSubmit, watch, setValue, formState: { errors } } = form;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Card>
        <CardHeader><CardTitle>Info Dasar</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Nama Tool</Label>
            <Input {...register('name')} placeholder="TikTok Video Downloader" />
            {errors.name && <p className="text-sm text-destructive mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <Label>Deskripsi</Label>
            <Textarea {...register('description')} placeholder="Download video TikTok tanpa watermark" />
            {errors.description && <p className="text-sm text-destructive mt-1">{errors.description.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Kategori</Label>
              <Select value={watch('category')} onValueChange={(v) => setValue('category', v)}>
                <SelectTrigger><SelectValue placeholder="Pilih kategori" /></SelectTrigger>
                <SelectContent>
                  {TOOL_CATEGORIES.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                </SelectContent>
              </Select>
              {errors.category && <p className="text-sm text-destructive mt-1">{errors.category.message}</p>}
            </div>
            <div>
              <Label>Tipe Tool</Label>
              <Select value={watch('type')} onValueChange={(v: any) => setValue('type', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {TOOL_TYPES.map((t) => <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <IconUploader value={watch('iconUrl') || ''} onChange={(url) => setValue('iconUrl', url)} />
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center justify-between border rounded-md p-3">
              <div>
                <Label>Premium</Label>
                <p className="text-xs text-muted-foreground">Hanya user premium</p>
              </div>
              <Switch checked={watch('isPremium')} onCheckedChange={(v) => setValue('isPremium', v)} />
            </div>
            <div className="flex items-center justify-between border rounded-md p-3">
              <div>
                <Label>Aktif</Label>
                <p className="text-xs text-muted-foreground">Tampil di aplikasi</p>
              </div>
              <Switch checked={watch('isActive')} onCheckedChange={(v) => setValue('isActive', v)} />
            </div>
          </div>
          <div>
            <Label>Urutan</Label>
            <Input type="number" {...register('order', { valueAsNumber: true })} />
          </div>
        </CardContent>
      </Card>

      {watch('type') !== 'native_fixed' && (
        <ApiConfigForm form={form} />
      )}

      <UiSchemaForm form={form} />

      <div className="flex justify-end gap-2">
        <Button type="submit" disabled={loading}>{loading ? 'Menyimpan...' : 'Simpan Tool'}</Button>
      </div>
    </form>
  );
}
