const MessageBubble = ({ message, isUser }) => {
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-3xl rounded-lg px-6 py-4 ${
          isUser
            ? 'bg-primary-600 text-white'
            : 'bg-white shadow-md border border-gray-200'
        }`}
      >
        {!isUser && message.score && (
          <div className="mb-3 pb-3 border-b border-gray-200">
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-2xl">📊</span>
              <span className="font-bold text-lg text-gray-900">
                Score: {message.score}/10
              </span>
            </div>
          </div>
        )}

        <div
          className={`whitespace-pre-wrap ${
            isUser ? 'text-white' : 'text-gray-800'
          }`}
        >
          {message.content}
        </div>

        {message.citations && message.citations.length > 0 && (
          <div className="mt-4 pt-3 border-t border-gray-200">
            <p className="text-sm font-medium text-gray-700 mb-2">
              📌 Citations:
            </p>
            {message.citations.map((citation, idx) => (
              <div
                key={idx}
                className="text-sm text-gray-600 bg-gray-50 p-2 rounded mb-2"
              >
                <span className="font-medium capitalize">
                  {citation.source.replace('_', ' ')}:
                </span>{' '}
                {citation.text}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;
