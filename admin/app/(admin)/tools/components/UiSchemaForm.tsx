'use client';
import { UseFormReturn, useFieldArray } from 'react-hook-form';
import type { ToolFormData } from '@/lib/schema';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Plus, Trash2 } from 'lucide-react';

export function UiSchemaForm({ form }: { form: UseFormReturn<ToolFormData> }) {
  const { register, watch, setValue, control } = form;
  const { fields, append, remove } = useFieldArray({ control, name: 'uiSchema.inputFields' });
  const ui = watch('uiSchema');

  return (
    <Card>
      <CardHeader><CardTitle>UI Schema (Form Input)</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label>Output Type</Label>
          <Select value={ui.outputType} onValueChange={(v: any) => setValue('uiSchema.outputType', v)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="media_url">Media URL (single)</SelectItem>
              <SelectItem value="media_list">Media List (multiple)</SelectItem>
              <SelectItem value="text">Text</SelectItem>
              <SelectItem value="json">JSON</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center justify-between border rounded-md p-3">
          <div>
            <Label>Preview Enabled</Label>
            <p className="text-xs text-muted-foreground">Tampilkan preview media</p>
          </div>
          <Switch checked={ui.previewEnabled} onCheckedChange={(v) => setValue('uiSchema.previewEnabled', v)} />
        </div>
        <div className="border-t pt-4">
          <div className="flex items-center justify-between mb-3">
            <Label>Input Fields</Label>
            <Button type="button" size="sm" variant="outline" onClick={() => append({ name: '', label: '', type: 'text', required: false })}>
              <Plus className="h-4 w-4 mr-1" /> Tambah Field
            </Button>
          </div>
          {fields.length === 0 && <p className="text-sm text-muted-foreground text-center py-4">Belum ada field</p>}
          <div className="space-y-3">
            {fields.map((field, idx) => (
              <div key={field.id} className="border rounded-md p-3 grid grid-cols-12 gap-2 items-end">
                <div className="col-span-3">
                  <Label className="text-xs">Name</Label>
                  <Input {...register(`uiSchema.inputFields.${idx}.name`)} placeholder="url" />
                </div>
                <div className="col-span-3">
                  <Label className="text-xs">Label</Label>
                  <Input {...register(`uiSchema.inputFields.${idx}.label`)} placeholder="Link Video" />
                </div>
                <div className="col-span-3">
                  <Label className="text-xs">Type</Label>
                  <Select value={watch(`uiSchema.inputFields.${idx}.type`)} onValueChange={(v: any) => setValue(`uiSchema.inputFields.${idx}.type`, v)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="text">Text</SelectItem>
                      <SelectItem value="url">URL</SelectItem>
                      <SelectItem value="textarea">Textarea</SelectItem>
                      <SelectItem value="dropdown">Dropdown</SelectItem>
                      <SelectItem value="number">Number</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="col-span-2">
                  <Label className="text-xs">Required</Label>
                  <Switch checked={watch(`uiSchema.inputFields.${idx}.required`)} onCheckedChange={(v) => setValue(`uiSchema.inputFields.${idx}.required`, v)} />
                </div>
                <div className="col-span-1">
                  <Button type="button" size="icon" variant="ghost" onClick={() => remove(idx)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
