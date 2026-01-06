"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useCurrentUser } from "@/hooks/use-current-user";
import { UnifiedSidebar } from "@/components/layout/unified-sidebar";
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
      <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-950">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading settings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background">
      <UnifiedSidebar />
      
      <main className="flex-1 overflow-y-auto">
        {/* Top Navbar */}
        <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 sm:px-6 py-3 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-gray-500" />
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
                {t.settings.title}
              </h2>
            </div>
          </div>
        </nav>

        <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 max-w-4xl mx-auto">
          {/* Account Section */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-500" />
                <CardTitle className="text-lg">{t.settings.account}</CardTitle>
              </div>
              <CardDescription>{t.settings.title}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Email</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{user?.email || 'Not set'}</p>
                </div>
              </div>
              <div className="h-px bg-gray-200 dark:bg-gray-700" />
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Username</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">@{user?.username || 'student'}</p>
                </div>
              </div>
              <div className="h-px bg-gray-200 dark:bg-gray-700" />
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Display Name</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{user?.displayName || 'Student'}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Appearance Section */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Palette className="w-5 h-5 text-purple-500" />
                <CardTitle className="text-lg">{t.settings.theme}</CardTitle>
              </div>
              <CardDescription>{t.settings.preferences}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{t.settings.theme}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {theme === 'dark' ? t.settings.darkMode : theme === 'light' ? t.settings.lightMode : t.settings.systemMode}
                  </p>
                </div>
                <ModeToggle />
              </div>
            </CardContent>
          </Card>

          {/* Notifications Section */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-yellow-500" />
                <CardTitle className="text-lg">{t.settings.notifications}</CardTitle>
              </div>
              <CardDescription>{t.settings.preferences}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{t.settings.dailyGoal}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t.dashboard.keepItUp}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                </label>
              </div>
              <div className="h-px bg-gray-200 dark:bg-gray-700" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{t.dashboard.streak}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t.dashboard.startYourStreak}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </CardContent>
          </Card>

          {/* Language Section */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-green-500" />
                <CardTitle className="text-lg">{t.settings.language}</CardTitle>
              </div>
              <CardDescription>{t.settings.interfaceLanguage}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{t.settings.interfaceLanguage}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {AVAILABLE_LOCALES.find(l => l.code === locale)?.nativeName || 'English'}
                  </p>
                </div>
                <select 
                  className="px-3 py-2 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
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
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{t.settings.preferences}</CardTitle>
              <CardDescription>{t.settings.soundEffects}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{t.settings.soundEffects}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t.settings.preferences}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
