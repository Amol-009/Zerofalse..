// File: app/(auth)/login/page.tsx
import { redirect } from "next/navigation";
import { Shield, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  // In real implementation, check if already authenticated
    // if (session) redirect("/dashboard");
      
        return (
            <div className="min-h-screen bg-background flex items-center justify-center p-4">
                  <div className="w-full max-w-md">
                          <div className="text-center mb-8">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                                                <Shield className="w-6 h-6 text-primary" />
                                                          </div>
                                                                    <h1 className="text-2xl font-bold mb-2">Welcome to Zerofalse</h1>
                                                                              <p className="text-text-secondary">Sign in to secure your AI-generated code</p>
                                                                                      </div>

                                                                                              <div className="p-6 rounded-xl bg-surface border border-border">
                                                                                                        <a href="/api/auth/signin/github">
                                                                                                                    <Button className="w-full gap-2" size="lg">
                                                                                                                                  <Github className="w-5 h-5" />
                                                                                                                                                Continue with GitHub
                                                                                                                                                            </Button>
                                                                                                                                                                      </a>
                                                                                                                                                                                
                                                                                                                                                                                          <p className="mt-4 text-xs text-text-muted text-center">
                                                                                                                                                                                                      By signing in, you agree to our Terms of Service and Privacy Policy.
                                                                                                                                                                                                                  We request access to your repositories to scan for vulnerabilities.
                                                                                                                                                                                                                            </p>
                                                                                                                                                                                                                                    </div>

                                                                                                                                                                                                                                            <div className="mt-8 text-center">
                                                                                                                                                                                                                                                      <a href="/" className="text-sm text-text-muted hover:text-text-primary transition-colors">
                                                                                                                                                                                                                                                                  ← Back to home
                                                                                                                                                                                                                                                                            </a>
                                                                                                                                                                                                                                                                                    </div>
                                                                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                                                                              </div>
                                                                                                                                                                                                                                                                                                );
                                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                                