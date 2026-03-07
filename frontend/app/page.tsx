
// File: app/page.tsx
import { Navbar } from "@/components/marketing/navbar";
import { Hero } from "@/components/marketing/hero";
import { ProblemSection } from "@/components/marketing/problem-section";
import { FeatureDemo } from "@/components/marketing/feature-demo";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { SocialProof } from "@/components/marketing/social-proof";
import { Pricing } from "@/components/marketing/pricing";
import { CTASection } from "@/components/marketing/cta-section";
import { Footer } from "@/components/marketing/footer";

export default function LandingPage() {
  return (
      <div className="min-h-screen bg-background">
            <Navbar />
                  <main>
                          <Hero />
                                  <ProblemSection />
                                          <FeatureDemo />
                                                  <HowItWorks />
                                                          <SocialProof />
                                                                  <Pricing />
                                                                          <CTASection />
                                                                                </main>
                                                                                      <Footer />
                                                                                          </div>
                                                                                            );
                                                                                            }
                                                                                            