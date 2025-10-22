import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { chatAPI } from '../api';
import toast from 'react-hot-toast';

const Chat = () => {
  const { chatId } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [chatInfo, setChatInfo] = useState(null);
  const [user, setUser] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    if (chatId) {
      loadChatHistory();
    } else {
      navigate('/upload');
    }
  }, [chatId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadChatHistory = async () => {
    try {
      const response = await chatAPI.getChatHistory(chatId);
      const chat = response.data.chat;
      
      // Filter out system messages for display
      const displayMessages = chat.messages.filter(msg => msg.role !== 'system');
      setMessages(displayMessages);
      setChatInfo({
        status: chat.status,
        averageScore: chat.averageScore,
        questions: chat.questions,
      });
    } catch (error) {
      console.error('Error loading chat:', error);
      navigate('/upload');
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || loading) return;

    if (chatInfo?.status === 'completed') {
      toast.error('This interview has been completed');
      return;
    }

    const userMessage = inputMessage.trim();
    setInputMessage('');
    setLoading(true);

    // Add user message to UI immediately
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);

    try {
      const response = await chatAPI.queryChat(chatId, userMessage);
      
      // Add AI response to messages
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: response.data.response,
          score: response.data.score,
          feedback: response.data.feedback,
          citations: response.data.citations,
        },
      ]);

      // Update chat info
      if (response.data.completed) {
        setChatInfo(prev => ({
          ...prev,
          status: 'completed',
          averageScore: response.data.averageScore,
        }));
      }
    } catch (error) {
      console.error('Error sending message:', error);
      // Remove the user message if there was an error
      setMessages(prev => prev.slice(0, -1));
      setInputMessage(userMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
    toast.success('Logged out successfully');
  };

  const handleNewInterview = () => {
    navigate('/upload');
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <span className="text-2xl font-bold text-primary-600">🎯 AI Interview</span>
              {chatInfo?.status === 'completed' && (
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  Completed - Score: {chatInfo.averageScore}/10
                </span>
              )}
            </div>
            <div className="flex items-center space-x-4">
              <button onClick={handleNewInterview} className="btn-secondary text-sm py-2">
                New Interview
              </button>
              <span className="text-gray-700">Hi, {user?.name}</span>
              <button onClick={handleLogout} className="text-gray-600 hover:text-gray-900">
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-3xl rounded-lg px-6 py-4 ${
                  message.role === 'user'
                    ? 'bg-primary-600 text-white'
                    : 'bg-white shadow-md border border-gray-200'
                }`}
              >
                {message.role === 'assistant' && message.score && (
                  <div className="mb-3 pb-3 border-b border-gray-200">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-2xl">📊</span>
                      <span className="font-bold text-lg text-gray-900">
                        Score: {message.score}/10
                      </span>
                    </div>
                  </div>
                )}
                
                <div className={`whitespace-pre-wrap ${message.role === 'user' ? 'text-white' : 'text-gray-800'}`}>
                  {message.content}
                </div>

                {message.citations && message.citations.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-gray-200">
                    <p className="text-sm font-medium text-gray-700 mb-2">📌 Citations:</p>
                    {message.citations.map((citation, idx) => (
                      <div key={idx} className="text-sm text-gray-600 bg-gray-50 p-2 rounded mb-2">
                        <span className="font-medium capitalize">{citation.source.replace('_', ' ')}:</span>{' '}
                        {citation.text}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {loading && (
            <div className="flex justify-start">
              <div className="bg-white shadow-md border border-gray-200 rounded-lg px-6 py-4">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-white border-t border-gray-200 px-4 py-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-end space-x-4">
            <textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={
                chatInfo?.status === 'completed'
                  ? 'Interview completed! Start a new interview to continue.'
                  : 'Type your answer here... (Press Enter to send)'
              }
              disabled={loading || chatInfo?.status === 'completed'}
              className="flex-1 resize-none border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
              rows="3"
            />
            <button
              onClick={handleSendMessage}
              disabled={loading || !inputMessage.trim() || chatInfo?.status === 'completed'}
              className="btn-primary px-8 py-3 h-fit disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending...' : 'Send'}
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-2 text-center">
            {chatInfo?.status === 'completed'
              ? `🎉 Interview completed! Your average score: ${chatInfo.averageScore}/10`
              : 'AI will evaluate your answer based on your resume and the job description'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Chat;
