"use client";

import { useCurrentUser } from "@/hooks/use-current-user";
import { AppShell } from "@/components/layout/app-shell";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { useTheme } from "next-themes";
import { Settings, Bell, Globe, Shield, Palette, ChevronRight, Volume2, Zap, Mail, User, AtSign } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { Locale, AVAILABLE_LOCALES } from "@/lib/i18n";

// iOS-style Settings Cell component
function SettingsCell({ 
  icon: Icon, 
  iconGradient, 
  label, 
  sublabel,
  action,
  isFirst = false,
  isLast = false
}: {
  icon: React.ElementType;
  iconGradient: string;
  label: string;
  sublabel?: string;
  action: React.ReactNode;
  isFirst?: boolean;
  isLast?: boolean;
}) {
  return (
    <div className={`flex items-center gap-3 px-3 py-2.5 ${!isLast ? 'border-b border-white/5' : ''}`}>
      <div className={`w-7 h-7 rounded-lg bg-linear-to-br ${iconGradient} flex items-center justify-center shrink-0`}>
        <Icon className="w-3.5 h-3.5 text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white truncate">{label}</p>
        {sublabel && <p className="text-xs text-slate-500 truncate">{sublabel}</p>}
      </div>
      <div className="shrink-0">{action}</div>
    </div>
  );
}

// iOS-style Settings Group component
function SettingsGroup({ 
  title, 
  children 
}: { 
  title: string; 
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 mb-1.5">{title}</p>
      <div className="bg-white/5 backdrop-blur-md rounded-xl border border-white/10 overflow-hidden">
        {children}
      </div>
    </div>
  );
}

// Compact Toggle Switch
function Toggle({ defaultChecked = false }: { defaultChecked?: boolean }) {
  return (
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" className="sr-only peer" defaultChecked={defaultChecked} />
      <div className="w-10 h-5 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-500 rounded-full peer peer-checked:after:translate-x-5 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
    </label>
  );
}

export default function SettingsPage() {
  const { user, isLoading } = useCurrentUser();
  const { theme } = useTheme();
  const { locale, setLocale, t } = useI18n();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-500 mx-auto mb-3"></div>
          <p className="text-slate-400 text-sm">{t.common.loading}</p>
        </div>
      </div>
    );
  }

  return (
    <AppShell bgClass="bg-slate-950">
      <div className="p-4 lg:p-6 max-w-2xl mx-auto space-y-4">
        {/* Compact Page Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-linear-to-br from-slate-600 to-slate-700 flex items-center justify-center">
            <Settings className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black text-white">{t.settings.title}</h1>
            <p className="text-xs text-slate-400">Manage your preferences</p>
          </div>
        </div>

        {/* Account Group */}
        <SettingsGroup title={t.settings.account}>
          <SettingsCell
            icon={Mail}
            iconGradient="from-blue-500 to-cyan-500"
            label="Email"
            sublabel={user?.email || 'Not set'}
            action={<ChevronRight className="w-4 h-4 text-slate-500" />}
            isFirst
          />
          <SettingsCell
            icon={AtSign}
            iconGradient="from-purple-500 to-pink-500"
            label="Username"
            sublabel={`@${user?.username || 'student'}`}
            action={<ChevronRight className="w-4 h-4 text-slate-500" />}
          />
          <SettingsCell
            icon={User}
            iconGradient="from-indigo-500 to-blue-500"
            label="Display Name"
            sublabel={user?.displayName || 'Student'}
            action={<ChevronRight className="w-4 h-4 text-slate-500" />}
            isLast
          />
        </SettingsGroup>

        {/* Appearance Group */}
        <SettingsGroup title={t.settings.theme}>
          <SettingsCell
            icon={Palette}
            iconGradient="from-purple-500 to-pink-500"
            label={t.settings.theme}
            sublabel={theme === 'dark' ? t.settings.darkMode : theme === 'light' ? t.settings.lightMode : t.settings.systemMode}
            action={<ModeToggle />}
            isFirst
            isLast
          />
        </SettingsGroup>

        {/* Notifications Group */}
        <SettingsGroup title={t.settings.notifications}>
          <SettingsCell
            icon={Zap}
            iconGradient="from-yellow-500 to-orange-500"
            label={t.settings.dailyGoal}
            sublabel={t.dashboard.keepItUp}
            action={<Toggle defaultChecked />}
            isFirst
          />
          <SettingsCell
            icon={Bell}
            iconGradient="from-red-500 to-pink-500"
            label={t.dashboard.streak}
            sublabel={t.dashboard.startYourStreak}
            action={<Toggle defaultChecked />}
            isLast
          />
        </SettingsGroup>

        {/* Language Group */}
        <SettingsGroup title={t.settings.language}>
          <SettingsCell
            icon={Globe}
            iconGradient="from-green-500 to-emerald-500"
            label={t.settings.interfaceLanguage}
            sublabel={AVAILABLE_LOCALES.find(l => l.code === locale)?.nativeName || 'English'}
            action={
              <select 
                className="px-2 py-1 bg-slate-800 border border-white/10 rounded-lg text-xs text-white focus:ring-2 focus:ring-indigo-500"
                value={locale}
                onChange={(e) => setLocale(e.target.value as Locale)}
              >
                {AVAILABLE_LOCALES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.nativeName}
                  </option>
                ))}
              </select>
            }
            isFirst
            isLast
          />
        </SettingsGroup>

        {/* Preferences Group */}
        <SettingsGroup title={t.settings.preferences}>
          <SettingsCell
            icon={Volume2}
            iconGradient="from-indigo-500 to-blue-500"
            label={t.settings.soundEffects}
            sublabel="Audio feedback"
            action={<Toggle defaultChecked />}
            isFirst
            isLast
          />
        </SettingsGroup>
      </div>
    </AppShell>
  );
}
