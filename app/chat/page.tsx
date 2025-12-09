"use client"

import { useState } from "react"
import { Send, Mic, Paperclip } from "lucide-react"
import ChatMessages from "@/components/chat-messages"
import Link from "next/link"

export default function ChatPage() {
  const [messages, setMessages] = useState([
    {
      type: "assistant",
      content: "Hi! I'm MyKamra AI, your personal search assistant. What can I help you find today?",
    },
  ])
  const [input, setInput] = useState("")

  const handleSend = () => {
    if (input.trim()) {
      setMessages([...messages, { type: "user", content: input }])
      setInput("")
      // Simulate AI response
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            type: "assistant",
            content: "I'm searching for what you need. Here are some relevant results...",
          },
        ])
      }, 1000)
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="border-b border-border px-6 md:px-8 py-4 flex items-center justify-between bg-card/50 backdrop-blur">
        <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">M</span>
          </div>
          <div>
            <p className="font-semibold text-foreground text-sm">MyKamra Chat</p>
            <p className="text-xs text-muted-foreground">AI Search Assistant</p>
          </div>
        </Link>
      </div>

      {/* Messages Area */}
      <ChatMessages messages={messages} />

      {/* Input Area */}
      <div className="border-t border-border px-6 md:px-8 py-6 bg-card/50 backdrop-blur">
        <div className="max-w-4xl mx-auto space-y-4">
          {/* Input box */}
          <div className="glass rounded-lg p-1">
            <div className="flex items-end gap-3 px-5 py-4 bg-card rounded-md">
              <input
                type="text"
                placeholder="Ask me anything..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="flex-1 bg-transparent text-foreground placeholder-muted-foreground outline-none text-base resize-none"
                rows={1}
              />
              <button className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0">
                <Mic className="w-5 h-5" />
              </button>
              <button className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0">
                <Paperclip className="w-5 h-5" />
              </button>
              <button
                onClick={handleSend}
                className="bg-primary text-primary-foreground p-2 rounded-md hover:bg-primary/90 transition-all flex-shrink-0"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Suggestion chips */}
          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2">
              {[
                "Find property in your city",
                "Search second-hand vehicles",
                "Find local services",
                "Check electricity support",
              ].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => {
                    setInput(suggestion)
                  }}
                  className="px-4 py-2 rounded-lg glass text-xs text-muted-foreground hover:text-foreground transition-all"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
