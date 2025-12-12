'use client';

import { SignUp } from '@clerk/nextjs';

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-blue-500 to-purple-600">
              <span className="text-xl font-bold text-white">SG</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Join Small Giants</h1>
          <p className="text-muted-foreground">Start your journey to master English & IT skills</p>
        </div>
        <SignUp 
          appearance={{
            elements: {
              rootBox: 'mx-auto',
              card: 'shadow-xl',
            }
          }}
        />
      </div>
    </div>
  );
}
