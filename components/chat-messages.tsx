export default function ChatMessages({ messages }: { messages: Array<{ type: string; content: string }> }) {
  return (
    <div className="flex-1 overflow-y-auto px-8 py-12">
      <div className="max-w-4xl mx-auto space-y-6">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-xl ${
                msg.type === "user"
                  ? "glass-dark rounded-3xl px-6 py-3 border border-white/10"
                  : "glass rounded-3xl px-6 py-4 border border-primary/30 neon-glow"
              }`}
            >
              <p className="text-white text-sm md:text-base">{msg.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
