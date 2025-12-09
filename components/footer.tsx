import Link from "next/link"

export default function Footer() {
  return (
    <footer className="px-4 md:px-8 py-12 border-t border-white/10">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Logo and tagline */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center">
              <span className="text-black font-bold">M</span>
            </div>
            <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              MyKamra
            </span>
          </div>
          <p className="text-sm text-gray-500">India's Smartest Multi-Search AI</p>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <h4 className="font-semibold text-white">Company</h4>
            <nav className="space-y-2">
              <Link href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">
                About
              </Link>
              <Link href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">
                Contact
              </Link>
            </nav>
          </div>
          <div className="space-y-3">
            <h4 className="font-semibold text-white">Legal</h4>
            <nav className="space-y-2">
              <Link href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">
                Terms
              </Link>
              <Link href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">
                Privacy
              </Link>
            </nav>
          </div>
        </div>

        {/* Bottom border */}
        <div className="pt-8 border-t border-white/10 text-center text-sm text-gray-500">
          <p>&copy; 2025 MyKamra AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
