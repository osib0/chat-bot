"use client";
import React, { useState } from "react";
import { Search, MessageSquare, Trash2, Edit3, X } from "lucide-react";

const Sidebar = ({
  onNewChat,
  clearHistory,
  messages,
}) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredMessages = messages.filter((message) =>
    message.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const conversations = [];
  if (filteredMessages.length > 0) {
    let currentConversation = {
      id: 1,
      title:
        filteredMessages[0].text.substring(0, 30) +
        (filteredMessages[0].text.length > 30 ? "..." : ""),
      messages: [filteredMessages[0]],
    };

    for (let i = 1; i < filteredMessages.length; i++) {
      if (filteredMessages[i].type === "user") {
        conversations.push(currentConversation);
        currentConversation = {
          id: conversations.length + 1,
          title:
            filteredMessages[i].text.substring(0, 30) +
            (filteredMessages[i].text.length > 30 ? "..." : ""),
          messages: [filteredMessages[i]],
        };
      } else {
        currentConversation.messages.push(filteredMessages[i]);
      }
    }
    conversations.push(currentConversation);
  }

  const deleteConversation = (conversation) => {
    setMessages((prev) =>
      prev.filter((msg) => !conversation.messages.includes(msg))
    );
  };

  return (
    <div className="w-full md:w-64 shrink-0 bg-gray-900 text-gray-100 flex flex-col h-full">
      {/* 📱 Mobile: Top row (New Chat + Icon) */}
      <div className="md:hidden flex items-center justify-between m-4 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-md">
        {/* New Chat */}
        <span
          onClick={() => {
            onNewChat(); // new chat start
          }}
          className="text-sm font-medium text-gray-200 cursor-pointer"
        >
          New Chat
        </span>

        {/* Close Sidebar */}
       
      </div>

      {/* 💻 Desktop: Full button */}
      <div className="hidden md:block p-4">
        <button
          onClick={onNewChat}
          className="flex items-center justify-center w-full py-3 px-4 bg-gray-800 hover:bg-gray-700 rounded-md transition-colors"
        >
          <Edit3 className="mr-2 h-4 w-4" />
          New chat
        </button>
      </div>

      {/* Search */}
      <div className="px-4 mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search chats"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full py-2 pl-10 pr-4 bg-gray-800 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-600"
          />
        </div>
      </div>

      {/* Chat list */}
      <div className="flex-1 overflow-y-auto px-4">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
          Today
        </h3>

        {conversations.length > 0 ? (
          conversations.map((conversation) => (
            <div
              key={conversation.id}
              className="group relative mb-1 py-2 px-3 rounded-md hover:bg-gray-800 cursor-pointer transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 truncate">
                  <MessageSquare className="h-4 w-4 text-gray-400 shrink-0" />
                  <span className="truncate text-sm">{conversation.title}</span>
                </div>

                <div className="opacity-0 group-hover:opacity-100 transition-opacity flex space-x-1">
                  <button
                    onClick={() => deleteConversation()}
                    className="p-1 hover:bg-gray-700 rounded"
                  >
                    <Trash2 className="h-3 w-3 text-gray-400" />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-sm italic">No conversations yet</p>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span>
            Total chats: {messages.filter((m) => m.type === "user").length}
          </span>
          <button
            onClick={clearHistory}
            className="hover:text-gray-200 transition-colors"
          >
            Clear history
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
