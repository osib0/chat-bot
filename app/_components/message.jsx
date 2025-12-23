"use client";
export default function ChatMessage({ message }) {
  const isUser = message.type === "user";
  const isError = message.type === "error";
  const isBot = message.type === "bot";

  const renderText = (text) => {
    if (Array.isArray(text)) {
      return text.map((line, i) => (
        <p key={i} className="mb-2 last:mb-0">
          {line}
        </p>
      ));
    }
    return <p>{text}</p>;
  };

  const getAvatar = () => {
    if (isUser)
      return (
        <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      );
    if (isBot)
      return (
        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      );
    return null;
  };

  const getAlignment = () => {
    if (isUser) return "flex justify-end";
    if (isError) return "flex justify-center";
    return "flex justify-start";
  };

  const getBubbleClass = () => {
    if (isUser) return "bg-purple-500 text-white ml-auto max-w-3xl";
    if (isError)
      return "bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 max-w-md";
    return "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 max-w-3xl";
  };

  if (isError) {
    return (
      <div className={`${getAlignment()} items-center mb-6`}>
        <div className={`p-4 rounded-lg ${getBubbleClass()}`}>
          <p className="whitespace-pre-wrap">{message.text}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`${getAlignment()} items-start gap-3 mb-6`}>
      {!isUser && <div className="shrink-0 mt-1">{getAvatar()}</div>}
      <div className={`p-4 rounded-lg ${getBubbleClass()}`}>
        <div className="whitespace-pre-wrap leading-relaxed">
          {renderText(message.text)}
        </div>

        {message.timestamp && (
          <span className="text-xs text-gray-500 block mt-2 opacity-75">
            {new Date(message.timestamp).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        )}
      </div>

      {isUser && <div className="shrink-0 mt-1">{getAvatar()}</div>}
    </div>
  );
}
