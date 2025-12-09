export default function ChatPreview() {
  const messages = [
    {
      type: "user",
      content: "Show me properties in Lucknow under 5000",
    },
    {
      type: "assistant",
      content: "I found 24 properties matching your criteria. Here are the top matches with best location scores:",
    },
    {
      type: "user",
      content: "Find second-hand scooter in Kanpur under 30000",
    },
  ]

  return (
    <section className="px-4 md:px-8 py-20 max-w-4xl mx-auto">
      <div className="space-y-6">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-md md:max-w-lg ${
                msg.type === "user"
                  ? "glass-dark rounded-3xl px-6 py-3 border-white/10"
                  : "glass rounded-3xl px-6 py-4 border-primary/30 neon-glow"
              }`}
            >
              <p className="text-white text-sm md:text-base">{msg.content}</p>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        <div className="flex justify-start">
          <div className="glass rounded-3xl px-6 py-4 border-primary/30">
            <div className="flex gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
