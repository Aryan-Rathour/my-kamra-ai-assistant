"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import AssistantBar from "@/components/AssistantBar";

export default function ResultsPage() {
  const searchParams = useSearchParams();
  const userMessage = searchParams.get("message");

  const [messages, setMessages] = useState([]);

  useEffect(() => {
    // Step 1 - user message
    setMessages([{ sender: "user", text: userMessage }]);

    // Step 2 - AI thinking
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "🤖 MyKamra AI Assistant is thinking…" }
      ]);
    }, 800);

    // Step 3 - AI intermediate
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text:
            "🔍 Sure, let me search for apartments in Bangalore under a budget of ₹19,500."
        }
      ]);
    }, 2000);

    // Step 4 - AI searching
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "🏠 MyKamra AI Assistant is searching properties…" }
      ]);
    }, 3500);

    // Step 5 - AI final results
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Here are the properties I found:",
          results: [
            {
              id: 1,
              title: "Spacious 2BHK Flat in HSR Layout",
              price: "₹18,500 / month",
              location: "HSR Layout, Bangalore"
            },
            {
              id: 2,
              title: "Modern 1BHK near Electronic City",
              price: "₹19,000 / month",
              location: "Electronic City, Bangalore"
            }
          ]
        }
      ]);
    }, 5000);
  }, [userMessage]);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center">
      
      {/* Messages scrollable */}
      <div className="flex-1 overflow-y-auto w-full flex justify-center">
        <div className="w-full max-w-5xl p-4 flex flex-col gap-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-full px-4 py-3 rounded-xl shadow-md ${
                  msg.sender === "user"
                    ? "bg-purple-500 text-white rounded-br-none"
                    : "bg-white/10 text-white rounded-bl-none"
                }`}
              >
                <p>{msg.text}</p>

                {msg.results && (
                  <div className="mt-3 grid grid-cols-1 gap-3">
                    {msg.results.map((item) => (
                      <div
                        key={item.id}
                        className="bg-white/5 border border-white/10 rounded-2xl p-4 shadow-md hover:bg-white/10 transition"
                      >
                        <h3 className="text-lg font-semibold mb-1">
                          {item.title}
                        </h3>
                        <p className="text-sm text-white/70 mb-1">
                          {item.location}
                        </p>
                        <span className="text-purple-400 font-semibold">
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Input bar always visible at bottom */}
      <div className="sticky bottom-0 w-full flex justify-center bg-black">
        <div className="w-full ">
          <AssistantBar />
        </div>
      </div>

    </div>
  );
}
