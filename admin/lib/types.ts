export interface HomeSection {
  id: string;
  type: 'banner' | 'text' | 'popular_tools' | 'new_tools' | 'announcement' | 'quick_access';
  order: number;
  visible: boolean;
  data: Record<string, any>;
}

export interface HomeConfig {
  sections: HomeSection[];
  version: string;
  publishedAt?: number;
  draft?: HomeConfig;
}

export interface ApiConfig {
  provider: string;
  baseUrl: string;
  endpoint: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  headers?: Record<string, string>;
  params?: Record<string, string>;
  responseMap?: Record<string, string>;
  secretRef?: string;
  timeout?: number;
}

export interface UiSchema {
  inputFields: Array<{
    name: string;
    label: string;
    type: 'text' | 'url' | 'textarea' | 'dropdown' | 'number';
    placeholder?: string;
    required?: boolean;
    options?: string[];
  }>;
  outputType: 'media_url' | 'media_list' | 'text' | 'json';
  previewEnabled?: boolean;
}

export interface Tool {
  id?: string;
  name: string;
  description: string;
  iconUrl: string;
  category: string;
  type: 'api_downloader' | 'form_processor' | 'native_fixed';
  apiConfig?: ApiConfig;
  uiSchema: UiSchema;
  isPremium: boolean;
  isActive: boolean;
  order: number;
  usageLimit?: number;
  createdAt?: number;
  updatedAt?: number;
}

export interface ApiEntry {
  id?: string;
  name: string;
  provider: string;
  baseUrl: string;
  secretRef?: string;
  endpoints: Array<{
    name: string;
    path: string;
    method: string;
    params?: Record<string, string>;
    responseMap?: Record<string, string>;
  }>;
  status: 'active' | 'inactive';
  usageLimit?: number;
  errorLogs?: Array<{ timestamp: number; message: string }>;
  createdAt?: number;
  updatedAt?: number;
}

export interface Category {
  id?: string;
  name: string;
  icon: string;
  order: number;
  isActive: boolean;
}

export interface Announcement {
  id?: string;
  title: string;
  body: string;
  type: 'info' | 'warning' | 'success' | 'error';
  isActive: boolean;
  createdAt?: number;
  expiresAt?: number;
}

export interface UserProfile {
  uid: string;
  email?: string;
  displayName?: string;
  photoURL?: string;
  premium?: {
    status: boolean;
    plan?: string;
    expiresAt?: number;
  };
  createdAt?: number;
  lastActive?: number;
}

export interface ThemeEntry {
  id?: string;
  name: string;
  description: string;
  previewUrl?: string;
  config: Record<string, any>;
  isPublic: boolean;
  version: string;
  publishedAt?: number;
}

export interface VersionInfo {
  id?: string;
  version: string;
  changelog: string;
  isLatest: boolean;
  publishedAt?: number;
}
