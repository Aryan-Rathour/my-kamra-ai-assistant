"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const suggestions = [
  "Find flat in Lucknow under 6000",
  "Buy used bike near you",
  "Electricity bill help",
  "Find PG near Gomti Nagar",
  "Search electricians nearby",
  "Search electricians nearby",
  "Search electricians nearby",
  "Search electricians nearby",
  "Search electricians nearby",
  "Search electricians nearby",
  "Search electricians nearby",
  "Search electricians nearby",
  "Search electricians nearby",
  "Search electricians nearby",
  "Search electricians nearby",
]

export default function SuggestionCarousel() {
  const [scroll, setScroll] = useState(0)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const scroll_amount = 300

  const handleScroll = (direction: "left" | "right") => {
    const element = document.getElementById("suggestions-scroll")
    if (element) {
      const newScroll = scroll + (direction === "left" ? -scroll_amount : scroll_amount)
      element.scrollTo({ left: newScroll, behavior: "smooth" })
      setScroll(newScroll)
      setCanScrollLeft(newScroll > 0)
      setCanScrollRight(newScroll < element.scrollWidth - element.clientWidth)
    }
  }

  return (
    <div className="space-y-4 mb-12 p-4">
      <p className="text-muted-foreground text-sm">Popular searches</p>

      <div className="relative">
        <div
          id="suggestions-scroll"
          className="flex gap-3 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [-ms-overflow-style:none]"
        >
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              className="flex-shrink-0 px-4 py-2 rounded-lg glass hover:bg-card transition-all text-sm text-muted-foreground hover:text-foreground whitespace-nowrap"
            >
              {suggestion}
            </button>
          ))}
        </div>

        {canScrollLeft && (
          <button
            onClick={() => handleScroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-lg bg-card border border-border hover:bg-muted text-foreground"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}

        {canScrollRight && (
          <button
            onClick={() => handleScroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-lg bg-card border border-border hover:bg-muted text-foreground"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  )
}
