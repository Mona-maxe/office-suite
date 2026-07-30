'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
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
  Sparkles,
  Shield,
  Globe,
  Zap,
  Users,
  ArrowLeft,
  Check,
  Star,
} from 'lucide-react';
import { useRef } from 'react';

const features = [
  { icon: FileText, title: 'Word Online', desc: 'محرر نصوص احترافي مع ذكاء اصطناعي للكتابة والتدقيق والترجمة', color: 'bg-blue-50 dark:bg-blue-950 text-blue-600' },
  { icon: Table, title: 'Excel Online', desc: 'جداول بيانات متقدمة مع تحليلات ذكية ورسوم بيانية تلقائية', color: 'bg-green-50 dark:bg-green-950 text-green-600' },
  { icon: Presentation, title: 'PowerPoint Online', desc: 'عروض تقديمية مبهرة مع قوالب جاهزة وAI للتصميم', color: 'bg-orange-50 dark:bg-orange-950 text-orange-600' },
  { icon: Mail, title: 'البريد الإلكتروني', desc: 'بريد إلكتروني ذكي مع AI للردود والتلخيص', color: 'bg-purple-50 dark:bg-purple-950 text-purple-600' },
  { icon: Calendar, title: 'التقويم', desc: 'تقويم متكامل مع مزامنة وتنبيهات ذكية', color: 'bg-red-50 dark:bg-red-950 text-red-600' },
  { icon: Database, title: 'قاعدة البيانات', desc: 'قاعدة بيانات مرئية قابلة للتخصيص', color: 'bg-teal-50 dark:bg-teal-950 text-teal-600' },
];

const stats = [
  { count: '50+', label: 'لغة مدعومة' },
  { count: 'AES-256', label: 'تشفير' },
  { count: '99.9%', label: 'وقت تشغيل' },
  { count: '∞', label: 'تخزين سحابي' },
];

export default function HomePage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="min-h-screen">
      {/* ═══════════════════════════════════ */}
      {/* Navigation */}
      {/* ═══════════════════════════════════ */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-primary-600 flex items-center justify-center text-white font-bold text-lg">
                O
              </div>
              <span className="font-bold text-xl text-foreground">OmniSuite</span>
            </Link>

            {/* Nav Links */}
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
              <a href="#features" className="hover:text-foreground transition-colors">المميزات</a>
              <a href="#pricing" className="hover:text-foreground transition-colors">الأسعار</a>
              <a href="#about" className="hover:text-foreground transition-colors">عن المنصة</a>
            </div>

            {/* CTA */}
            <div className="flex items-center gap-3">
              <Link
                href="/auth/login"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden sm:block"
              >
                تسجيل الدخول
              </Link>
              <Link
                href="/auth/register"
                className="px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium transition-all hover:shadow-lg hover:shadow-primary-500/25"
              >
                ابدأ مجاناً
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* ═══════════════════════════════════ */}
      {/* Hero Section */}
      {/* ═══════════════════════════════════ */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-grid opacity-40" />
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl" />
        </div>

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-300 text-sm font-medium mb-8 border border-primary-200 dark:border-primary-800"
          >
            <Sparkles className="w-4 h-4" />
            منصة المكتب الذكية — أطلق العنان لإنتاجيتك
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-5xl md:text-7xl font-extrabold text-foreground leading-tight tracking-tight"
          >
            كل أدوات مكتبك
            <br />
            <span className="bg-clip-text text-transparent bg-animated-gradient bg-300%">
              في منصة واحدة
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            بديل كامل لـ Microsoft 365 وGoogle Workspace بلمسة عربية احترافية.
            Word، Excel، PowerPoint، بريد إلكتروني، تقويم والمزيد — مع ذكاء اصطناعي مدمج.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/auth/register"
              className="px-8 py-4 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-semibold text-lg transition-all hover:shadow-2xl hover:shadow-primary-500/25 hover:-translate-y-0.5"
            >
              ابدأ الآن مجاناً
              <ArrowLeft className="inline-block mr-2 w-5 h-5" />
            </Link>
            <Link
              href="#features"
              className="px-8 py-4 rounded-2xl bg-secondary hover:bg-secondary/80 text-foreground font-semibold text-lg transition-all border border-border"
            >
              استكشف المميزات
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.1 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-xl mx-auto"
          >
            {stats.map((stat, i) => (
              <div key={i} className="glass rounded-2xl p-4 text-center">
                <div className="text-2xl font-bold text-primary-600">{stat.count}</div>
                <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════ */}
      {/* Features Section */}
      {/* ═══════════════════════════════════ */}
      <section id="features" className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              كل ما تحتاجه في مكان واحد
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              مجموعة كاملة من الأدوات المكتبية المتكاملة مع بعضها البعض
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group glass rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer border border-transparent hover:border-primary-200 dark:hover:border-primary-800"
              >
                <div className={`inline-flex p-3 rounded-xl ${feature.color} mb-4`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════ */}
      {/* AI Section */}
      {/* ═══════════════════════════════════ */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                ذكاء اصطناعي متكامل
                <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-500 to-pink-500">
                  في كل أداة
                </span>
              </h2>
              <div className="mt-6 space-y-4">
                {['كتابة المحتوى وتدقيقه', 'ترجمة فورية لأكثر من 50 لغة', 'تحليل البيانات وإنشاء التقارير', 'إنشاء العروض التقديمية تلقائياً', 'تلخيص المستندات الطويلة', 'كتابة وتصحيح الأكواد البرمجية'].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="glass-strong rounded-3xl p-8 text-center relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-animated-gradient opacity-20" />
              <div className="relative z-10">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent-500 to-pink-500 flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">مساعد OmniSuite الذكي</h3>
                <p className="text-muted-foreground mb-6">
                  اسأل أي شيء عن مستنداتك، بياناتك، أو حتى إنشاء محتوى جديد بالكامل
                </p>
                <div className="bg-background rounded-2xl p-4 text-right border border-border">
                  <p className="text-sm text-foreground">
                    ✨ أنشئ لي تقريراً تفصيلياً عن المبيعات الشهرية مع رسوم بيانية
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════ */}
      {/* CTA Section */}
      {/* ═══════════════════════════════════ */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-strong rounded-3xl p-12 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-animated-gradient opacity-10" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                جاهز للانطلاق؟
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
                انضم إلى آلاف المستخدمين الذين يثقون في OmniSuite لإدارة أعمالهم
              </p>
              <Link
                href="/auth/register"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-semibold text-lg transition-all hover:shadow-2xl hover:shadow-primary-500/25"
              >
                ابدأ الآن — مجاناً تماماً
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════ */}
      {/* Footer */}
      {/* ═══════════════════════════════════ */}
      <footer className="border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center text-white font-bold">O</div>
                <span className="font-bold text-lg">OmniSuite</span>
              </div>
              <p className="text-sm text-muted-foreground">منصة المكتب العربية المتكاملة</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">المنتج</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <a href="#" className="block hover:text-foreground">Word</a>
                <a href="#" className="block hover:text-foreground">Excel</a>
                <a href="#" className="block hover:text-foreground">PowerPoint</a>
                <a href="#" className="block hover:text-foreground">البريد</a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">الشركة</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <a href="#" className="block hover:text-foreground">عن المنصة</a>
                <a href="#" className="block hover:text-foreground">الوظائف</a>
                <a href="#" className="block hover:text-foreground">المدونة</a>
                <a href="#" className="block hover:text-foreground">اتصل بنا</a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">قانوني</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <a href="#" className="block hover:text-foreground">الخصوصية</a>
                <a href="#" className="block hover:text-foreground">الشروط</a>
                <a href="#" className="block hover:text-foreground">الأمان</a>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            © 2026 OmniSuite. جميع الحقوق محفوظة.
          </div>
        </div>
      </footer>
    </div>
  );
}
