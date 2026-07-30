'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  FileText,
  Table,
  Presentation,
  Mail,
  Calendar,
  Database,
  PenTool,
  FolderOpen,
  Settings,
  Users,
  Search,
  Bell,
  Sun,
  Moon,
  LogOut,
  ChevronDown,
  Plus,
  Star,
  Clock,
  Trash2,
  Sparkles,
  ArrowUpRight,
  LayoutDashboard,
  MessageSquare,
  Video,
  Mic,
} from 'lucide-react';
import { useState } from 'react';
import { useTheme } from 'next-themes';

const apps = [
  { name: 'Word', icon: FileText, color: 'from-blue-500 to-blue-600', bgLight: 'bg-blue-50 dark:bg-blue-950', desc: 'محرر نصوص احترافي', href: '/word' },
  { name: 'Excel', icon: Table, color: 'from-green-500 to-green-600', bgLight: 'bg-green-50 dark:bg-green-950', desc: 'جداول بيانات متقدمة', href: '/excel' },
  { name: 'PowerPoint', icon: Presentation, color: 'from-orange-500 to-orange-600', bgLight: 'bg-orange-50 dark:bg-orange-950', desc: 'عروض تقديمية مبهرة', href: '/powerpoint' },
  { name: 'البريد', icon: Mail, color: 'from-purple-500 to-purple-600', bgLight: 'bg-purple-50 dark:bg-purple-950', desc: 'بريد إلكتروني ذكي', href: '/email' },
  { name: 'التقويم', icon: Calendar, color: 'from-red-500 to-red-600', bgLight: 'bg-red-50 dark:bg-red-950', desc: 'تقويم ومهام', href: '/calendar' },
  { name: 'قاعدة البيانات', icon: Database, color: 'from-teal-500 to-teal-600', bgLight: 'bg-teal-50 dark:bg-teal-950', desc: 'قاعدة بيانات مرئية', href: '/database' },
  { name: 'Whiteboard', icon: PenTool, color: 'from-pink-500 to-pink-600', bgLight: 'bg-pink-50 dark:bg-pink-950', desc: 'سبورة تعاونية', href: '/whiteboard' },
  { name: 'الملفات', icon: FolderOpen, color: 'from-amber-500 to-amber-600', bgLight: 'bg-amber-50 dark:bg-amber-950', desc: 'إدارة الملفات السحابية', href: '/files' },
];

const quickActions = [
  { icon: Plus, label: 'مستند جديد', href: '/word/new' },
  { icon: Table, label: 'جدول جديد', href: '/excel/new' },
  { icon: Presentation, label: 'عرض جديد', href: '/powerpoint/new' },
  { icon: Sparkles, label: 'AI مساعد', href: '/ai' },
];

const recentFiles = [
  { name: 'تقرير المبيعات Q3.docx', app: 'Word', date: 'منذ 5 دقائق', starred: true },
  { name: 'الميزانية السنوية.xlsx', app: 'Excel', date: 'منذ ساعة', starred: true },
  { name: 'عرض المشروع الجديد.pptx', app: 'PowerPoint', date: 'منذ 3 ساعات', starred: false },
  { name: 'ملاحظات الاجتماع.docx', app: 'Word', date: 'أمس', starred: false },
];

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { theme, setTheme } = useTheme();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} glass-strong border-l border-border transition-all duration-300 flex flex-col`}>
        {/* Logo */}
        <div className="p-4 border-b border-border flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center text-white font-bold text-lg shrink-0">
            O
          </div>
          {sidebarOpen && (
            <span className="font-bold text-lg">OmniSuite</span>
          )}
        </div>

        {/* Quick Actions */}
        <div className="p-3">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white transition-all text-sm font-medium">
            <Plus className="w-5 h-5" />
            {sidebarOpen && 'إنشاء جديد'}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
          <a href="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-300 text-sm font-medium">
            <LayoutDashboard className="w-5 h-5" />
            {sidebarOpen && 'لوحة التحكم'}
          </a>
          {apps.map((app) => (
            <Link
              key={app.name}
              href={app.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary transition-all text-sm"
            >
              <app.icon className="w-5 h-5" />
              {sidebarOpen && app.name}
            </Link>
          ))}
        </nav>

        {/* Bottom Section */}
        <div className="p-3 border-t border-border space-y-1">
          <Link href="/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary transition-all text-sm">
            <Settings className="w-5 h-5" />
            {sidebarOpen && 'الإعدادات'}
          </Link>
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary transition-all text-sm"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            {sidebarOpen && (theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن')}
          </button>
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-muted-foreground text-sm">
            <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center text-primary-600 font-medium text-sm shrink-0">
              أ
            </div>
            {sidebarOpen && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">أحمد محمد</p>
                <p className="text-xs text-muted-foreground truncate">ahmed@email.com</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Top Bar */}
        <header className="sticky top-0 z-10 glass border-b border-border px-6 py-3 flex items-center gap-4">
          <div className="flex-1 relative max-w-md">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="search"
              placeholder="ابحث عن أي شيء..."
              className="w-full pr-10 pl-4 py-2.5 rounded-xl bg-secondary border border-border focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all text-sm"
            />
          </div>
          <button className="relative p-2.5 rounded-xl hover:bg-secondary transition-colors text-muted-foreground">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
          </button>
        </header>

        {/* Dashboard Content */}
        <div className="p-6">
          <motion.div variants={container} initial="hidden" animate="show">
            {/* Welcome */}
            <motion.div variants={item} className="mb-8">
              <h1 className="text-2xl font-bold text-foreground">مرحباً بك في OmniSuite 👋</h1>
              <p className="text-muted-foreground mt-1">مساء الخير! إليك تحديثات اليوم</p>
            </motion.div>

            {/* Apps Grid */}
            <motion.div variants={item} className="mb-8">
              <h2 className="text-lg font-semibold text-foreground mb-4">التطبيقات</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {apps.map((app) => (
                  <Link
                    key={app.name}
                    href={app.href}
                    className={`group relative overflow-hidden rounded-2xl p-5 ${app.bgLight} border border-border hover:border-primary-300 dark:hover:border-primary-700 transition-all hover:shadow-lg hover:-translate-y-1`}
                  >
                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${app.color} text-white mb-3`}>
                      <app.icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary-600 transition-colors">{app.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{app.desc}</p>
                    <ArrowUpRight className="absolute left-3 top-3 w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0" />
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* Quick Actions & Recent Files */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Recent Files */}
              <motion.div variants={item} className="lg:col-span-2">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-foreground">الملفات الأخيرة</h2>
                  <Link href="/files" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                    عرض الكل
                  </Link>
                </div>
                <div className="glass rounded-2xl divide-y divide-border">
                  {recentFiles.map((file, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 hover:bg-secondary/50 transition-colors cursor-pointer">
                      <div className="p-2 rounded-lg bg-secondary">
                        {file.app === 'Word' ? <FileText className="w-5 h-5 text-blue-500" /> :
                         file.app === 'Excel' ? <Table className="w-5 h-5 text-green-500" /> :
                         <Presentation className="w-5 h-5 text-orange-500" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{file.name}</p>
                        <p className="text-xs text-muted-foreground flex items-center gap-2">
                          <Clock className="w-3 h-3" /> {file.date}
                        </p>
                      </div>
                      <button className="p-1.5 rounded-lg hover:bg-secondary transition-colors">
                        <Star className={`w-4 h-4 ${file.starred ? 'text-yellow-500 fill-yellow-500' : 'text-muted-foreground'}`} />
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Quick Actions */}
              <motion.div variants={item}>
                <h2 className="text-lg font-semibold text-foreground mb-4">إجراءات سريعة</h2>
                <div className="glass rounded-2xl p-4 space-y-2">
                  {quickActions.map((action, i) => (
                    <Link
                      key={i}
                      href={action.href}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-secondary transition-colors group"
                    >
                      <div className="p-2 rounded-lg bg-primary-50 dark:bg-primary-950 text-primary-600 group-hover:bg-primary-100 dark:group-hover:bg-primary-900 transition-colors">
                        <action.icon className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-medium text-foreground">{action.label}</span>
                    </Link>
                  ))}
                </div>

                {/* Storage */}
                <div className="glass rounded-2xl p-4 mt-4">
                  <h3 className="text-sm font-semibold text-foreground mb-3">المساحة التخزينية</h3>
                  <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full" style={{ width: '35%' }} />
                  </div>
                  <p className="text-xs text-muted-foreground mt-2 flex justify-between">
                    <span>3.5 GB مستخدم</span>
                    <span>من 10 GB</span>
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
