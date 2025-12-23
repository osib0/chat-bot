"use client";
import React, { useRef, useEffect } from "react";
import { Plus, Mic, Send } from "lucide-react";

const ChatInput = ({
  question,
  setQuestion,
  askQuestion,
  isLoading,
  onKeyPress,
}) => {
  const textareaRef = useRef(null);

  // Auto-resize textarea based on content
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
    }
  }, [question]);

  return (
    <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
      <div className="max-w-3xl mx-auto">
        <div className="relative flex items-end bg-gray-100 dark:bg-gray-800 rounded-lg">
          <button className="p-3 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors">
            <Plus className="h-5 w-5" />
          </button>

          <textarea
            ref={textareaRef}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={onKeyPress} // 👈 yahin handleKeyPress aata hai
            disabled={isLoading} // ✅ YAHIN
            className="flex-1 bg-transparent py-3 px-2 outline-none resize-none"
            placeholder="Send a message..."
            rows={1}
          />

          <button className="p-3 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors">
            <Mic className="h-5 w-5" />
          </button>

          <button
            onClick={askQuestion}
            disabled={isLoading || !question.trim()} // ✅ YAHIN
            className="p-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>

        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
          ChatBot can make mistakes. Consider checking important information.
        </p>
      </div>
    </div>
  );
};

export default ChatInput;
