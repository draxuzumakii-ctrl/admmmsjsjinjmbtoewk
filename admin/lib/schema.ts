import { z } from 'zod';

export const toolSchema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter').max(80),
  description: z.string().min(5, 'Deskripsi minimal 5 karakter').max(500),
  iconUrl: z.string().url('Icon harus URL valid').or(z.literal('')),
  category: z.string().min(1, 'Kategori wajib dipilih'),
  type: z.enum(['api_downloader', 'form_processor', 'native_fixed']),
  isPremium: z.boolean().default(false),
  isActive: z.boolean().default(true),
  order: z.number().int().min(0).default(0),
  usageLimit: z.number().int().min(0).optional(),
  apiConfig: z.object({
    provider: z.string().optional(),
    baseUrl: z.string().url().optional().or(z.literal('')),
    endpoint: z.string().optional(),
    method: z.enum(['GET', 'POST', 'PUT', 'DELETE']).default('POST'),
    secretRef: z.string().optional(),
    timeout: z.number().int().min(1000).max(120000).default(30000),
  }).optional(),
  uiSchema: z.object({
    inputFields: z.array(z.object({
      name: z.string().min(1),
      label: z.string().min(1),
      type: z.enum(['text', 'url', 'textarea', 'dropdown', 'number']),
      placeholder: z.string().optional(),
      required: z.boolean().default(false),
      options: z.array(z.string()).optional(),
    })).default([]),
    outputType: z.enum(['media_url', 'media_list', 'text', 'json']).default('media_url'),
    previewEnabled: z.boolean().default(false),
  }),
});

export type ToolFormData = z.infer<typeof toolSchema>;

export const apiSchema = z.object({
  name: z.string().min(2),
  provider: z.string().min(1),
  baseUrl: z.string().url(),
  secretRef: z.string().optional(),
  status: z.enum(['active', 'inactive']).default('active'),
  usageLimit: z.number().int().min(0).optional(),
  endpoints: z.array(z.object({
    name: z.string().min(1),
    path: z.string().min(1),
    method: z.enum(['GET', 'POST', 'PUT', 'DELETE']),
  })).default([]),
});

export type ApiFormData = z.infer<typeof apiSchema>;

export const categorySchema = z.object({
  name: z.string().min(2),
  icon: z.string().default('folder'),
  order: z.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
});

export const announcementSchema = z.object({
  title: z.string().min(2),
  body: z.string().min(5),
  type: z.enum(['info', 'warning', 'success', 'error']).default('info'),
  isActive: z.boolean().default(true),
});

export const sectionSchema = z.object({
  id: z.string(),
  type: z.enum(['banner', 'text', 'popular_tools', 'new_tools', 'announcement', 'quick_access']),
  order: z.number().int(),
  visible: z.boolean(),
  data: z.record(z.any()).default({}),
});

export const homeConfigSchema = z.object({
  sections: z.array(sectionSchema),
  version: z.string().default('1.0.0'),
});
