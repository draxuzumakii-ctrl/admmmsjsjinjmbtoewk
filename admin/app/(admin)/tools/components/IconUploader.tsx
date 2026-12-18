'use client';
import { useState } from 'react';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '@/lib/firebase';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Upload, X } from 'lucide-react';
import { toast } from 'sonner';

interface IconUploaderProps {
  value: string;
  onChange: (url: string) => void;
}

export function IconUploader({ value, onChange }: IconUploaderProps) {
  const [uploading, setUploading] = useState(false);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const path = `public/icons/${Date.now()}-${file.name}`;
      const storageRef = ref(storage, path);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      onChange(url);
      toast.success('Icon berhasil diupload');
    } catch (err: any) {
      toast.error('Upload gagal: ' + err.message);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <Label>Icon</Label>
      <div className="flex items-center gap-3 mt-2">
        {value && (
          <div className="relative">
            <img src={value} alt="" className="h-16 w-16 rounded-md border object-cover" />
            <button type="button" onClick={() => onChange('')} className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full p-1">
              <X className="h-3 w-3" />
            </button>
          </div>
        )}
        <label className="cursor-pointer">
          <input type="file" accept="image/*" className="hidden" onChange={handleUpload} disabled={uploading} />
          <Button type="button" variant="outline" disabled={uploading} asChild>
            <span><Upload className="h-4 w-4 mr-2" />{uploading ? 'Uploading...' : 'Upload Icon'}</span>
          </Button>
        </label>
      </div>
      <Input className="mt-2" value={value} onChange={(e) => onChange(e.target.value)} placeholder="atau paste URL icon" />
    </div>
  );
}
