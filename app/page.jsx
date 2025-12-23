
"use client";
import { useState, useEffect, useRef } from "react";
import { URL } from "@/constants";
import ChatInput from "./_components/chatinput";
import Sidebar from "./_components/sidebar";
import { ChevronLeft, Menu, Mic, Send } from "lucide-react";
import ChatMessage from "./_components/message";

export default function Page() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const messagesEndRef = useRef(null);

  // Scroll to bottom on new messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  const onClose = () => {
    setIsSidebarOpen(false);
  };
  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Load history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem("chatHistory");
    if (savedHistory) {
      setMessages(JSON.parse(savedHistory));
    }
  }, []);

  // Save to localStorage whenever messages change
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem("chatHistory", JSON.stringify(messages));
    }
  }, [messages]);

  // Clear history function (acts as "New chat")
  const clearHistory = () => {
    setMessages([]);
    localStorage.removeItem("chatHistory");
    setError(null);
  };

  const payload = {
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "user",
        content: question,
      },
    ],
  };

  const startNewChat = () => {
    setMessages([]);
    setError(null);
    localStorage.removeItem("chatHistory");
  };

  const askQuestion = async () => {
    if (!question.trim()) return;

    const userMessage = {
      type: "user",
      text: question.trim(),
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setQuestion("");
    setIsLoading(true);
    setError(null);

    // Update payload with full conversation history for context
    const fullPayload = {
      ...payload,
      messages: messages
        .map((m) => ({
          role: m.type === "user" ? "user" : "assistant",
          content: m.text,
        }))
        .concat([{ role: "user", content: userMessage.text }]),
    };

    try {
      const response = await fetch(URL, {
        method: "POST",
        headers: {
          Authorization:
            `Bearer ${process.env.NEXT_PUBLIC_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(fullPayload),
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      const data = await response.json();
      console.log(data);

      if (data.choices && data.choices[0] && data.choices[0].message) {
        let aiResponse = data.choices[0].message.content.trim();
        const botMessage = {
          type: "bot",
          text: aiResponse,
          timestamp: new Date().toISOString(),
        };

        setMessages((prev) => [...prev, botMessage]);
      } else {
        throw new Error("Invalid response from API");
      }
    } catch (err) {
      console.error(err);
      setError(err.message);
      const errorMessage = {
        type: "error",
        text: `Error: ${err.message}`,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Enter key in input
  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      askQuestion();
    }
  };

  // Prompt suggestions for empty state
  const suggestions = [
    "Explain quantum computing in simple terms",
    "Write a short story about a robot's adventure",
    "What are the best ways to learn React?",
    "Generate a workout plan for beginners",
  ];

  return (
    <div className="flex h-screen bg-gray-50  text-gray-900 overflow-hidden">
      <div
        className={`${
          isSidebarOpen ? "" : "md:flex hidden"
        } fixed md:sticky h-screen z-50`}
      >
        <Sidebar
          clearHistory={clearHistory}
          onNewChat={startNewChat}
          messages={messages}
          messageCount={messages.length}
        />
      </div>
      {isSidebarOpen && (
        <div
          className="w-screen h-screen fixed top-0 left-0 z-40 bg-black/20"
          onClick={onClose}
        />
      )}

      <div className="flex-1 flex flex-col bg-white min-w-0">
        <header className="flex items-center justify-between p-4 border-b border-gray-200 bg-white">
          <h1 className="text-xl font-semibold text-gray-900">AI Chat Bot</h1>

          <button
            className="md:hidden p-2 rounded hover:bg-gray-100"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-6">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
              <div className="text-6xl">🤖</div>
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Welcome to Chat Bot
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  What can I help with?
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-md w-full">
                {suggestions.map((suggestion, idx) => (
                  <button
                    key={idx}
                    onClick={() => setQuestion(suggestion)}
                    className="p-3 text-left rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-sm"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages.map((message, index) => (
                <ChatMessage key={index} message={message} />
              ))}
              <div ref={messagesEndRef} />
            </>
          )}
          {isLoading && (
            <div className="flex justify-start">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-linear-to-br from-green-500 to-green-600 rounded-full shrink-0 flex items-center justify-center text-white">
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg max-w-3xl">
                  <div className="flex items-center space-x-2">
                    <div className="animate-pulse bg-gray-300 dark:bg-gray-600 rounded-full h-4 w-4"></div>
                    <span className="text-gray-600 dark:text-gray-400">
                      Chat Bot is typing...
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
          {error && (
            <div className="flex justify-center">
              <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 p-4 rounded-lg text-center">
                <span className="text-red-600 dark:text-red-400">{error}</span>
              </div>
            </div>
          )}
        </div>

        <ChatInput
          question={question}
          setQuestion={setQuestion}
          askQuestion={askQuestion}
          isLoading={isLoading}
          onKeyPress={handleKeyPress}
        />
      </div>
    </div>
  );
}
