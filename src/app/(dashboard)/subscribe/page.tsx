"use client";

import { useCurrentUser } from "@/hooks/use-current-user";
import { useRouter } from "next/navigation";
import { useI18n } from "@/providers/i18n-provider";
import {
  Check,
  Sparkles,
  Shield,
  Rocket,
  Code,
  BookOpen,
  Zap,
  ArrowLeft,
  Phone,
  MessageCircle,
} from "lucide-react";

export default function SubscribePage() {
  const { user, isLoading: userLoading } = useCurrentUser();
  const router = useRouter();
  const { t } = useI18n();

  // Check if already has access
  const hasAccess = user?.subscription?.status === "active" || user?.adminOverride?.hasAccess;

  // Contact info - update these with your real details!
  const phoneNumber = "+48 123 456 789"; // Your phone number
  const facebookUrl = "https://facebook.com/sproutsly"; // Your Facebook page

  if (userLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500" />
      </div>
    );
  }

  const features = [
    {
      icon: <BookOpen className="w-5 h-5" />,
      title: t.subscribe.allCourses,
      description: t.subscribe.allCoursesDesc,
    },
    {
      icon: <Code className="w-5 h-5" />,
      title: t.subscribe.pythonChallenges,
      description: t.subscribe.pythonChallengesDesc,
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: t.subscribe.unlimitedProgress,
      description: t.subscribe.unlimitedProgressDesc,
    },
    {
      icon: <Rocket className="w-5 h-5" />,
      title: t.subscribe.newContent,
      description: t.subscribe.newContentDesc,
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: t.subscribe.lifetimeUpdates,
      description: t.subscribe.lifetimeUpdatesDesc,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-purple-900/20 to-slate-900 flex flex-col">
      {/* Back Button */}
      <div className="p-4">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          {t.common.back}
        </button>
      </div>

      {/* Main Content - Centered */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="max-w-lg w-full">
          {/* Already Has Access */}
          {hasAccess && (
            <div className="bg-emerald-500/20 border border-emerald-500/30 rounded-xl p-6 mb-8 text-center">
              <div className="flex items-center justify-center gap-2 text-emerald-400 mb-2">
                <Check className="w-6 h-6" />
                <span className="text-lg font-bold">{t.subscribe.youHaveAccess}</span>
              </div>
              <p className="text-slate-300">
                {t.subscribe.enjoyUnlimited}
              </p>
              <button
                onClick={() => router.push("/courses")}
                className="mt-4 px-6 py-2 bg-emerald-500 text-white rounded-lg font-medium hover:bg-emerald-600 transition-colors"
              >
                {t.subscribe.goToCourses}
              </button>
            </div>
          )}

          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/20 rounded-full text-purple-400 text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              {t.subscribe.pro}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              {t.subscribe.unlockPotential}
            </h1>
            <p className="text-lg text-slate-400 max-w-md mx-auto">
              {t.subscribe.unlimitedAccess}
            </p>
          </div>

          {/* Pricing Card */}
          <div className="bg-slate-800/50 border border-purple-500/30 rounded-2xl overflow-hidden">
            {/* Badge */}
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-center py-2 text-sm font-medium">
              {t.subscribe.fullAccess}
            </div>

            <div className="p-6 sm:p-8">
              {/* Features */}
              <div className="space-y-3 mb-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400 shrink-0">
                      {feature.icon}
                    </div>
                    <div>
                      <p className="text-white font-medium">{feature.title}</p>
                      <p className="text-slate-400 text-sm">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Contact Section */}
              {!hasAccess && (
                <div className="space-y-4">
                  <div className="text-center mb-6">
                    <p className="text-white font-medium mb-1">{t.subscribe.howToSubscribe}</p>
                    <p className="text-slate-400 text-sm">
                      {t.subscribe.contactInfo}
                    </p>
                  </div>

                  {/* Contact Buttons */}
                  <div className="space-y-3">
                    {/* Phone */}
                    <a
                      href={`tel:${phoneNumber.replace(/\s/g, '')}`}
                      className="flex items-center justify-center gap-3 w-full px-6 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-bold hover:opacity-90 transition-opacity"
                    >
                      <Phone className="w-5 h-5" />
                      <span>{phoneNumber}</span>
                    </a>

                    {/* Facebook */}
                    <a
                      href={facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-3 w-full px-6 py-4 bg-[#1877F2] text-white rounded-xl font-bold hover:opacity-90 transition-opacity"
                    >
                      <MessageCircle className="w-5 h-5" />
                      <span>Facebook Messenger</span>
                    </a>
                  </div>
                </div>
              )}

              {/* Secure Info */}
              <div className="flex items-center justify-center gap-2 mt-6 text-slate-500 text-sm">
                <Shield className="w-4 h-4" />
                {t.subscribe.secureInfo}
              </div>
            </div>
          </div>

          {/* FAQ - Simplified */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-800/30 rounded-xl p-4">
              <h3 className="text-white font-medium mb-1 text-sm">Jak długo trwa aktywacja?</h3>
              <p className="text-slate-400 text-xs">
                Twoje konto zostanie odblokowane w ciągu 24 godzin po potwierdzeniu.
              </p>
            </div>
            <div className="bg-slate-800/30 rounded-xl p-4">
              <h3 className="text-white font-medium mb-1 text-sm">Czy mogę najpierw spróbować?</h3>
              <p className="text-slate-400 text-xs">
                Tak! Oferujemy darmowe lekcje demo do wypróbowania.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

