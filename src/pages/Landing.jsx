import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100">
      {/* Navbar */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-primary-600">🎯 AI Interview Prep</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/login" className="text-gray-700 hover:text-primary-600 font-medium">
                Login
              </Link>
              <Link to="/signup" className="btn-primary">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 animate-fadeIn">
            Ace Your Next Interview with
            <span className="text-primary-600"> AI-Powered Practice</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto animate-fadeIn">
            Upload your resume and job description. Practice with an AI interviewer that asks 
            relevant questions, evaluates your answers using RAG technology, and gives you 
            personalized feedback to improve.
          </p>
          <div className="flex justify-center space-x-4 animate-fadeIn">
            <Link to="/signup" className="btn-primary text-lg px-8 py-3">
              Start Practicing Now
            </Link>
            <a href="#features" className="btn-secondary text-lg px-8 py-3">
              Learn More
            </a>
          </div>
        </div>

        {/* Features Section */}
        <div id="features" className="mt-24 grid md:grid-cols-3 gap-8">
          <div className="card text-center animate-fadeIn">
            <div className="text-4xl mb-4">📄</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Upload Documents</h3>
            <p className="text-gray-600">
              Simply upload your resume and job description PDFs. Our AI extracts and analyzes the content.
            </p>
          </div>

          <div className="card text-center animate-fadeIn" style={{ animationDelay: '0.1s' }}>
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">AI Interview</h3>
            <p className="text-gray-600">
              Practice with an AI interviewer that generates relevant questions based on the job description.
            </p>
          </div>

          <div className="card text-center animate-fadeIn" style={{ animationDelay: '0.2s' }}>
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Get Feedback</h3>
            <p className="text-gray-600">
              Receive scores (1-10) and detailed feedback on your answers with resume-based insights.
            </p>
          </div>
        </div>

        {/* How It Works */}
        <div className="mt-24">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-primary-100 text-primary-600 w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                1
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Sign Up</h4>
              <p className="text-gray-600 text-sm">Create your free account</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 text-primary-600 w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                2
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Upload Files</h4>
              <p className="text-gray-600 text-sm">Upload resume & job description</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 text-primary-600 w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                3
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Start Interview</h4>
              <p className="text-gray-600 text-sm">Answer AI-generated questions</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 text-primary-600 w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                4
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Get Feedback</h4>
              <p className="text-gray-600 text-sm">Improve with AI insights</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-24 bg-primary-600 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Ace Your Interview?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of candidates who have improved their interview skills with AI
          </p>
          <Link to="/signup" className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-block">
            Get Started for Free
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2025 AI Interview Prep. All rights reserved. created by Anurag Sharma</p>
          <p className="mt-2 text-gray-400 text-sm">Powered by OpenAI & RAG Technology</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
