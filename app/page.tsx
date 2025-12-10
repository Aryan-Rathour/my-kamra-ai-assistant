"use client"
import HeroSection from "@/components/hero-section"
import SuggestionCarousel from "@/components/suggestion-carousel"
import ActionButtons from "@/components/action-buttons"
import ChatPreview from "@/components/chat-preview"
import FeatureCards from "@/components/feature-cards"
import {Footer} from "@/components/footer"
import { MobileBottomNav } from "@/components/mobile-bottom-nav"
import { Toaster } from "@/components/toaster"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black overflow-hidden">
      {/* Background gradient blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute top-1/2 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-primary/5 rounded-full blur-3xl opacity-20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <HeroSection />
        {/* <div className="px-4 md:px-8 py-12">
          <SuggestionCarousel />
          <ActionButtons />
        </div> */}
        <ChatPreview />
        <FeatureCards />
 
          <Footer />
              <MobileBottomNav />
         
      

            
      </div>
             <Toaster />
    </main>
  )
}
