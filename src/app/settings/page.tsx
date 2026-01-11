"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useCurrentUser } from "@/hooks/use-current-user";
import { AppShell } from "@/components/layout/app-shell";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { useTheme } from "next-themes";
import { Settings, Bell, Globe, Shield, Palette } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { Locale, AVAILABLE_LOCALES } from "@/lib/i18n";

export default function SettingsPage() {
  const { user, isLoading } = useCurrentUser();
  const { theme } = useTheme();
  const { locale, setLocale, t } = useI18n();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mx-auto mb-4"></div>
          <p className="text-slate-400">{t.common.loading}</p>
        </div>
      </div>
    );
  }

  return (
    <AppShell bgClass="bg-slate-950">
      <div className="p-6 lg:p-8 max-w-4xl mx-auto space-y-6">
        {/* Page Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl bg-linear-to-br from-slate-600 to-slate-700 flex items-center justify-center">
            <Settings className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white">{t.settings.title}</h1>
            <p className="text-sm text-slate-400">Manage your account and preferences</p>
          </div>
        </div>

        {/* Account Section */}
        <Card className="border-white/10 bg-white/5 backdrop-blur-md shadow-xl">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-lg text-white">{t.settings.account}</CardTitle>
                <CardDescription className="text-slate-400">Manage your account information</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="font-medium text-white">Email</p>
                <p className="text-sm text-slate-400">{user?.email || 'Not set'}</p>
              </div>
            </div>
            <div className="h-px bg-white/10" />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="font-medium text-white">Username</p>
                <p className="text-sm text-slate-400">@{user?.username || 'student'}</p>
              </div>
            </div>
            <div className="h-px bg-white/10" />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="font-medium text-white">Display Name</p>
                <p className="text-sm text-slate-400">{user?.displayName || 'Student'}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Appearance Section */}
        <Card className="border-white/10 bg-white/5 backdrop-blur-md shadow-xl">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Palette className="w-5 h-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-lg text-white">{t.settings.theme}</CardTitle>
                <CardDescription className="text-slate-400">Customize your visual experience</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="font-medium text-white">{t.settings.theme}</p>
                <p className="text-sm text-slate-400">
                  {theme === 'dark' ? t.settings.darkMode : theme === 'light' ? t.settings.lightMode : t.settings.systemMode}
                </p>
              </div>
              <ModeToggle />
            </div>
          </CardContent>
        </Card>

        {/* Notifications Section */}
        <Card className="border-white/10 bg-white/5 backdrop-blur-md shadow-xl">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
                <Bell className="w-5 h-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-lg text-white">{t.settings.notifications}</CardTitle>
                <CardDescription className="text-slate-400">Manage your notification preferences</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-white">{t.settings.dailyGoal}</p>
                <p className="text-sm text-slate-400">{t.dashboard.keepItUp}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
              </label>
            </div>
            <div className="h-px bg-white/10" />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-white">{t.dashboard.streak}</p>
                <p className="text-sm text-slate-400">{t.dashboard.startYourStreak}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Language Section */}
        <Card className="border-white/10 bg-white/5 backdrop-blur-md shadow-xl">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-lg text-white">{t.settings.language}</CardTitle>
                <CardDescription className="text-slate-400">Choose your preferred interface language</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="font-medium text-white">{t.settings.interfaceLanguage}</p>
                <p className="text-sm text-slate-400">
                  {AVAILABLE_LOCALES.find(l => l.code === locale)?.nativeName || 'English'}
                </p>
              </div>
              <select 
                className="px-3 py-2 bg-slate-800 border border-white/10 rounded-lg text-sm text-white focus:ring-2 focus:ring-indigo-500"
                value={locale}
                onChange={(e) => setLocale(e.target.value as Locale)}
              >
                {AVAILABLE_LOCALES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.nativeName}
                  </option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Learning Preferences */}
        <Card className="border-white/10 bg-white/5 backdrop-blur-md shadow-xl">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-indigo-500 to-blue-500 flex items-center justify-center">
                <Settings className="w-5 h-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-lg text-white">{t.settings.preferences}</CardTitle>
                <CardDescription className="text-slate-400">Customize your learning experience</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-white">{t.settings.soundEffects}</p>
                <p className="text-sm text-slate-400">{t.settings.preferences}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
              </label>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
