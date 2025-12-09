"use client"

import { useState } from "react"
import { MapPin, Mic, Search, ArrowRight } from "lucide-react"
import Link from "next/link"
import AssistantBar from "../components/AssistantBar"
import NixitoHero from "../components/NixitoHero"

export default function HeroSection() {
  const [input, setInput] = useState("")

  return (
    <section className="min-h-screen flex items-center justify-center px-4 md:px-8 pt-12 pb-20">
      <div className="max-w-3xl w-full text-center">
        <NixitoHero/>

        {/* Search Input */}
        <div className="space-y-4">
          
            <AssistantBar/>
        </div>

      </div>
    </section>
  )
}
