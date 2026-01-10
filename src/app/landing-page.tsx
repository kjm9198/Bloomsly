'use client';

import Link from 'next/link';
import { ArrowRight, BookOpen, Code, Trophy, Users, Zap, CheckCircle, Star, Sparkles, Rocket, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { SproutlyLogo } from '@/components/ui/sproutly-logo';

export default function LandingPage() {
  const features = [
    {
      icon: Code,
      title: 'Interactive Coding',
      description: 'Learn programming through fun, game-like challenges that make coding feel like play.'
    },
    {
      icon: Trophy,
      title: 'Earn Achievements',
      description: 'Collect XP, badges, and climb the leaderboard as you master new skills.'
    },
    {
      icon: BookOpen,
      title: 'Structured Learning',
      description: 'Follow a carefully designed curriculum that builds your skills step by step.'
    },
    {
      icon: Users,
      title: 'Join Dojos',
      description: 'Learn together in virtual classrooms with teachers and fellow students.'
    },
    {
      icon: Zap,
      title: 'Track Progress',
      description: 'See your growth with detailed stats, streaks, and level progression.'
    },
    {
      icon: Sparkles,
      title: 'AI-Powered',
      description: 'Get personalized hints and feedback powered by advanced AI technology.'
    }
  ];

  const benefits = [
    'Start learning in minutes - no installation needed',
    'Supports multiple languages: Python, JavaScript, and more',
    'Build real coding skills through practical challenges',
    'Join a community of learners from around the world',
    'Track your progress and celebrate every milestone',
    'Perfect for ages 8 and up - never too early to start!'
  ];

  const stats = [
    { value: '10,000+', label: 'Active Learners' },
    { value: '50+', label: 'Coding Challenges' },
    { value: '95%', label: 'Success Rate' },
    { value: '20+', label: 'Countries' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-md border-b border-border z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                <SproutlyLogo className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-foreground">Sproutly</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/auth/sign-in">
                <Button variant="ghost" size="lg" className="font-semibold">
                  Sign In
                </Button>
              </Link>
              <Link href="/auth/sign-up">
                <Button size="lg" className="bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold shadow-lg">
                  Get Started Free
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-semibold text-sm mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Learn to code the fun way!</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 tracking-tight">
              Master Coding Through
              <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Interactive Challenges
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto">
              Join thousands of students learning programming through gamified lessons, 
              fun challenges, and real-world projects.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/auth/sign-up">
                <Button size="lg" className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-lg px-8 py-6 shadow-2xl shadow-indigo-500/20">
                  Start Learning Free
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="#features">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 font-semibold">
                  Learn More
                </Button>
              </Link>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mt-20 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Sproutly provides all the tools and resources to make learning to code fun, 
              engaging, and effective.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-2 border-border hover:border-indigo-500/50 transition-all hover:shadow-lg">
                  <CardContent className="p-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mb-4 shadow-lg">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 font-semibold text-sm mb-6">
                <Target className="w-4 h-4" />
                <span>Why Choose Sproutly?</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
                Start Your Coding Journey Today
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Whether you're a complete beginner or looking to sharpen your skills, 
                Sproutly makes learning to code accessible, fun, and rewarding.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-emerald-500 shrink-0 mt-1" />
                    <span className="text-lg text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 p-8 shadow-2xl">
                <div className="h-full bg-background rounded-2xl p-6 flex flex-col justify-center items-center">
                  <Rocket className="w-24 h-24 text-indigo-600 dark:text-indigo-400 mb-6" />
                  <h3 className="text-2xl font-bold text-foreground mb-4 text-center">
                    Ready to Level Up?
                  </h3>
                  <p className="text-muted-foreground text-center mb-6">
                    Join our community of learners and start building amazing things with code!
                  </p>
                  <Link href="/auth/sign-up">
                    <Button size="lg" className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold">
                      Get Started Now
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Loved by Students Worldwide
          </h2>
          <p className="text-xl text-muted-foreground mb-12">
            See what our community has to say about learning with Sproutly
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Alex M.',
                role: 'Age 14',
                content: "Sproutly made coding so much fun! I never thought I'd enjoy learning to program, but the game-like challenges keep me coming back every day.",
                rating: 5
              },
              {
                name: 'Sarah L.',
                role: 'Parent',
                content: "My daughter started with zero coding experience and now she's building her own projects! The progress tracking helps me see how much she's learning.",
                rating: 5
              },
              {
                name: 'James K.',
                role: 'Age 12',
                content: "The leaderboard motivates me to keep learning! I love competing with my friends and earning new badges. Best learning app ever!",
                rating: 5
              }
            ].map((testimonial, index) => (
              <Card key={index} className="border-2 border-border">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <p className="text-foreground mb-4 italic">"{testimonial.content}"</p>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 shadow-2xl">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Ready to Start Coding?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join thousands of students already learning with Sproutly. 
              Create your free account in seconds!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/auth/sign-up">
                <Button size="lg" className="bg-white text-indigo-600 hover:bg-gray-100 font-bold text-lg px-8 py-6 shadow-xl">
                  Sign Up Free
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/auth/sign-in">
                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 text-lg px-8 py-6 font-semibold">
                  Sign In
                </Button>
              </Link>
            </div>
            <p className="text-white/80 text-sm mt-6">
              No credit card required • Free forever • Start learning today
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-border bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                <SproutlyLogo className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-foreground">Sproutly</span>
            </div>
            <div className="text-center md:text-left">
              <p className="text-muted-foreground">
                © 2025 Sproutly. Making coding education accessible and fun for everyone.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
