
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function AuthCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    // Handle OAuth callback
    // Exchange code for session
    // Redirect to dashboard or onboarding
    const timer = setTimeout(() => {
      router.push("/dashboard");
    }, 1500);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin mx-auto mb-4" />
        <h1 className="text-lg font-medium mb-2">Completing sign in...</h1>
        <p className="text-text-muted text-sm">Please wait while we connect your account</p>
      </div>
    </div>
  );
}
