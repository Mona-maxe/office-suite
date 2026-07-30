// ═══════════════════════════════════════════
// OmniSuite Shared Types
// ═══════════════════════════════════════════

export interface ApiResponse<T = any> {
  success: boolean;
  data: T;
  statusCode: number;
  timestamp: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  avatar?: string;
  role: UserRole;
  isEmailVerified: boolean;
  is2FAEnabled: boolean;
  preferences?: UserPreferences;
  createdAt: string;
  lastLoginAt?: string;
}

export interface UserPreferences {
  language: string;
  theme: 'light' | 'dark' | 'system';
  timezone: string;
  fontSize: 'small' | 'medium' | 'large';
  compactMode: boolean;
  reducedMotion: boolean;
}

export type UserRole = 'USER' | 'ADMIN' | 'SUPER_ADMIN';

export interface FileItem {
  id: string;
  name: string;
  mimeType: string;
  fileType: string;
  size: number;
  path: string;
  isFolder: boolean;
  isStarred: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Document {
  id: string;
  title: string;
  content?: any;
  isPublic: boolean;
  shareLink?: string;
  version: number;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface SpreadsheetData {
  id: string;
  title: string;
  sheets: any[];
  isPublic: boolean;
  shareLink?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PresentationData {
  id: string;
  title: string;
  slides: any[];
  theme?: string;
  isPublic: boolean;
  shareLink?: string;
  createdAt: string;
  updatedAt: string;
}

export interface EmailMessage {
  id: string;
  from: string;
  to: string[];
  subject: string;
  body: string;
  isRead: boolean;
  isStarred: boolean;
  isDraft: boolean;
  isSpam: boolean;
  isTrash: boolean;
  labels: string[];
  createdAt: string;
}

export interface CalendarEventData {
  id: string;
  title: string;
  description?: string;
  location?: string;
  startTime: string;
  endTime: string;
  isAllDay: boolean;
  color: string;
}

// Supported Languages
export const SUPPORTED_LANGUAGES = [
  { code: 'ar', name: 'العربية', dir: 'rtl' },
  { code: 'en', name: 'English', dir: 'ltr' },
  { code: 'fr', name: 'Français', dir: 'ltr' },
  { code: 'es', name: 'Español', dir: 'ltr' },
  { code: 'de', name: 'Deutsch', dir: 'ltr' },
  { code: 'zh', name: '中文', dir: 'ltr' },
  { code: 'ja', name: '日本語', dir: 'ltr' },
  { code: 'ko', name: '한국어', dir: 'ltr' },
  { code: 'hi', name: 'हिन्दी', dir: 'ltr' },
  { code: 'tr', name: 'Türkçe', dir: 'ltr' },
] as const;

export type SupportedLanguage = typeof SUPPORTED_LANGUAGES[number]['code'];
