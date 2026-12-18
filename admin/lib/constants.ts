export const TOOL_CATEGORIES = [
  { id: 'media-downloader', name: 'Media Downloader', icon: 'download' },
  { id: 'converter', name: 'Format & File Converter', icon: 'refresh-cw' },
  { id: 'content-studio', name: 'Content Studio', icon: 'sparkles' },
  { id: 'media-utilities', name: 'Media Utilities', icon: 'wrench' },
  { id: 'premium', name: 'Premium Tools', icon: 'crown' },
] as const;

export const TOOL_TYPES = [
  { id: 'api_downloader', name: 'API Downloader', desc: 'Download media via API' },
  { id: 'form_processor', name: 'Form Processor', desc: 'Proses input form via API' },
  { id: 'native_fixed', name: 'Native Fixed', desc: 'Kode native (butuh update APK)' },
] as const;

export const SECTION_TYPES = [
  { id: 'banner', name: 'Banner', desc: 'Gambar promosi' },
  { id: 'text', name: 'Text', desc: 'Teks pengantar' },
  { id: 'popular_tools', name: 'Popular Tools', desc: 'Grid tools populer' },
  { id: 'new_tools', name: 'New Tools', desc: 'Tools terbaru' },
  { id: 'announcement', name: 'Announcement', desc: 'Pengumuman' },
  { id: 'quick_access', name: 'Quick Access', desc: 'Akses cepat' },
] as const;

export const THEME_NAMES = [
  'Obsidian Liquid',
  'Arctic Frost',
  'Midnight Blue',
  'Amethyst',
  'Ember',
] as const;

export const API_METHODS = ['GET', 'POST', 'PUT', 'DELETE'] as const;

export const API_PROVIDERS = [
  'TikTok',
  'Instagram',
  'Facebook',
  'Pinterest',
  'X',
  'YouTube',
  'Custom',
] as const;
