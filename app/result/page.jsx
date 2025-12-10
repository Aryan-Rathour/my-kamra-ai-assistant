"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import AssistantBar from "@/components/AssistantBar";
import useMyKamraWS from "../../utils/useMyKamraWS";

export default function ResultsPage() {
  const searchParams = useSearchParams();
  const userMessage = searchParams.get("message");

  const [messages, setMessages] = useState([]);

  // Callback to handle incoming WebSocket messages
  const handleWSMessage = useCallback((wsData) => {
    if (wsData.type === "final" && wsData.results) {
      // For final results with properties
      setMessages(prev => [
        ...prev,
        {
          sender: "ai",
          type: wsData.type,
          text: wsData.message,
          results: wsData.results.results
        }
      ]);
    } else {
      // Other messages (Thinking, intermediate, Searching, error)
      setMessages(prev => [
        ...prev,
        {
          sender: "ai",
          type: wsData.type || "message",
          text: wsData.message
        }
      ]);
    }
  }, []);

  // WebSocket hook
  const { sendMessage, connected } = useMyKamraWS(handleWSMessage);

  // Send user message once WS is connected
  useEffect(() => {
    if (userMessage && connected) {
      // Add user message to state
      setMessages([{ sender: "user", text: userMessage }]);

      // Send WS payload
      sendMessage({
        context: "",
        message: userMessage,
        model: "openrouter",
        submodel: "nvidia/nemotron-nano-12b-v2-vl:free",
      });
    }
  }, [userMessage, connected, sendMessage]);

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
                {/* AI message types */}
                {msg.sender === "ai" && msg.type && (
                  <span className="text-sm text-white/50 mr-2">{msg.type}</span>
                )}
                <p>{msg.text}</p>

                {/* Render property results if available */}
                {msg.results && (
                  <div className="mt-3 grid grid-cols-1 gap-3">
                    {msg.results.map((item) => (
                      <div
                        key={item.id}
                        className="bg-white/5 border border-white/10 rounded-2xl p-4 shadow-md hover:bg-white/10 transition"
                      >
                        <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
                        <p className="text-sm text-white/70 mb-1">{item.address}</p>
                        <p className="text-sm text-white/70 mb-1">
                          BHK: {item.bhk} | Rent: ₹{item.rent} | Deposit: ₹{item.deposit}
                        </p>
                        <span className="text-purple-400 font-semibold">
                          Furnished: {item.furnished} | Rating: {item.rating}
                        </span>
                        {item.images && (
                          <div className="flex gap-2 mt-2 overflow-x-auto">
                            {item.images.map((img, idx) => (
                              <img
                                key={idx}
                                src={img}
                                alt={item.title}
                                className="w-24 h-24 object-cover rounded-lg"
                              />
                            ))}
                          </div>
                        )}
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
        <div className="w-full">
          <AssistantBar />
        </div>
      </div>
    </div>
  );
}
