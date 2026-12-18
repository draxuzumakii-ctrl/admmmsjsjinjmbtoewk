'use client';
import { UseFormReturn } from 'react-hook-form';
import type { ToolFormData } from '@/lib/schema';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { API_METHODS, API_PROVIDERS } from '@/lib/constants';

export function ApiConfigForm({ form }: { form: UseFormReturn<ToolFormData> }) {
  const { register, watch, setValue } = form;
  const api = watch('apiConfig') || {};

  return (
    <Card>
      <CardHeader><CardTitle>API Configuration</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Provider</Label>
            <Select value={api.provider || ''} onValueChange={(v) => setValue('apiConfig.provider', v)}>
              <SelectTrigger><SelectValue placeholder="Pilih provider" /></SelectTrigger>
              <SelectContent>
                {API_PROVIDERS.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Method</Label>
            <Select value={api.method || 'POST'} onValueChange={(v: any) => setValue('apiConfig.method', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {API_METHODS.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div>
          <Label>Base URL</Label>
          <Input {...register('apiConfig.baseUrl')} placeholder="https://api.example.com" />
        </div>
        <div>
          <Label>Endpoint</Label>
          <Input {...register('apiConfig.endpoint')} placeholder="/download" />
        </div>
        <div>
          <Label>Secret Ref (nama secret di Secret Manager)</Label>
          <Input {...register('apiConfig.secretRef')} placeholder="tiktok_api_key" />
        </div>
        <div>
          <Label>Timeout (ms)</Label>
          <Input type="number" {...register('apiConfig.timeout', { valueAsNumber: true })} placeholder="30000" />
        </div>
      </CardContent>
    </Card>
  );
}
