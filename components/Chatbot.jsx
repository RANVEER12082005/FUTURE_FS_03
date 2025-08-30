// src/components/Chatbot.jsx
"use client";

import { useState } from "react";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { text: input, sender: "user" };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      if (!response.ok) {
        throw new Error("API response was not ok.");
      }

      const data = await response.json();
      const aiMessage = { text: data.reply, sender: "ai" };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Failed to get AI response:", error);
      const errorMessage = {
        text: "Sorry, I'm having trouble connecting right now. Please try again later.",
        sender: "ai",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {isOpen && (
        <div className="w-80 h-96 bg-neutral-900 border border-blue-500/30 rounded-lg shadow-2xl flex flex-col animate-slide-in-from-bottom-animation">
          <div className="p-4 border-b border-neutral-700 text-white font-bold text-center">
            RE-Bot Assistant
          </div>
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-xs px-3 py-2 rounded-lg ${
                    msg.sender === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-neutral-700 text-neutral-200"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="text-neutral-400 text-sm animate-pulse">
                RE-Bot is thinking...
              </div>
            )}
          </div>
          <form
            onSubmit={handleSubmit}
            className="p-4 border-t border-neutral-700"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about bikes, gear..."
              className="w-full bg-neutral-800 text-white rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
              disabled={isLoading}
            />
          </form>
        </div>
      )}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="h-15 w-15 bg-[url(/images/chatbot.png)] bg-center bg-cover text-white rounded-full p-4 shadow-lg hover:bg-neutral-900 transition-transform hover:scale-110 hover:cursor-pointer"
        aria-label="Toggle Chat"
      ></button>
    </div>
  );
}
