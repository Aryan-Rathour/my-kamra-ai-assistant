import Link from "next/link"
import { Home, History, Bookmark, Settings } from "lucide-react"

export default function ChatSidebar() {
  return (
    <div className="hidden md:flex w-64 border-r border-white/10 flex-col bg-black/50 backdrop-blur">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center">
            <span className="text-black font-bold text-sm">M</span>
          </div>
          <span className="font-bold text-white">MyKamra</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-6 space-y-4">
        <Link
          href="/"
          className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-white/10 text-gray-300 hover:text-primary transition-all"
        >
          <Home className="w-5 h-5" />
          <span className="text-sm">Home</span>
        </Link>

        <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-white/10 text-gray-300 hover:text-primary transition-all">
          <History className="w-5 h-5" />
          <span className="text-sm">History</span>
        </button>

        <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-white/10 text-gray-300 hover:text-primary transition-all">
          <Bookmark className="w-5 h-5" />
          <span className="text-sm">Saved</span>
        </button>
      </nav>

      {/* Special Actions */}
      <div className="border-t border-white/10 p-6 space-y-3">
        <button className="w-full glass rounded-lg p-3 border border-white/20 hover:border-primary/50 text-sm text-gray-300 hover:text-primary transition-all">
          📋 List Property
        </button>
        <button className="w-full glass rounded-lg p-3 border border-white/20 hover:border-primary/50 text-sm text-gray-300 hover:text-primary transition-all">
          🤝 Become Partner
        </button>
      </div>

      {/* Settings */}
      <div className="border-t border-white/10 p-6">
        <button className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-white/10 text-gray-300 hover:text-primary transition-all w-full">
          <Settings className="w-5 h-5" />
          <span className="text-sm">Settings</span>
        </button>
      </div>
    </div>
  )
}
