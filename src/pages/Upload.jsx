import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { documentAPI, chatAPI } from '../api';
import toast from 'react-hot-toast';

const Upload = () => {
  const navigate = useNavigate();
  const [documents, setDocuments] = useState([]);
  const [uploading, setUploading] = useState({ resume: false, job_description: false });
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const response = await documentAPI.list();
      setDocuments(response.data.documents);
    } catch (error) {
      console.error('Error fetching documents:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e, fileType) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      toast.error('Please upload a PDF file');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error('File size must be less than 10MB');
      return;
    }

    setUploading({ ...uploading, [fileType]: true });
    
    try {
      await documentAPI.upload(file, fileType);
      toast.success(`${fileType === 'resume' ? 'Resume' : 'Job Description'} uploaded successfully!`);
      fetchDocuments();
    } catch (error) {
      console.error('Upload error:', error);
    } finally {
      setUploading({ ...uploading, [fileType]: false });
      e.target.value = '';
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this document?')) {
      return;
    }

    try {
      await documentAPI.delete(id);
      toast.success('Document deleted successfully');
      fetchDocuments();
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  const handleStartInterview = async () => {
    const hasResume = documents.some(doc => doc.fileType === 'resume');
    const hasJD = documents.some(doc => doc.fileType === 'job_description');

    if (!hasResume || !hasJD) {
      toast.error('Please upload both resume and job description before starting');
      return;
    }

    try {
      const response = await chatAPI.startChat();
      toast.success('Interview started!');
      navigate(`/chat/${response.data.chatId}`);
    } catch (error) {
      console.error('Start interview error:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
    toast.success('Logged out successfully');
  };

  const resumeDoc = documents.find(doc => doc.fileType === 'resume');
  const jdDoc = documents.find(doc => doc.fileType === 'job_description');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <span className="text-2xl font-bold text-primary-600">🎯 AI Interview Prep</span>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Hi, {user?.name}</span>
              <button onClick={handleLogout} className="text-gray-600 hover:text-gray-900">
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Upload Your Documents</h1>
          <p className="text-gray-600 text-lg">
            Upload your resume and job description to start your AI interview practice
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Resume Upload */}
            <div className="card">
              <div className="text-center mb-6">
                <div className="text-5xl mb-4">📄</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Resume</h3>
                <p className="text-gray-600 text-sm">Upload your latest resume (PDF)</p>
              </div>

              {resumeDoc ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-green-600 text-2xl">✓</span>
                      <div>
                        <p className="font-medium text-gray-900">{resumeDoc.fileName}</p>
                        <p className="text-sm text-gray-600">
                          {new Date(resumeDoc.uploadedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDelete(resumeDoc.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ) : (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-4">
                  <p className="text-gray-500 mb-2">No resume uploaded</p>
                </div>
              )}

              <label className="btn-primary w-full cursor-pointer text-center block">
                {uploading.resume ? 'Uploading...' : resumeDoc ? 'Replace Resume' : 'Upload Resume'}
                <input
                  type="file"
                  accept=".pdf"
                  onChange={(e) => handleFileUpload(e, 'resume')}
                  disabled={uploading.resume}
                  className="hidden"
                />
              </label>
            </div>

            {/* Job Description Upload */}
            <div className="card">
              <div className="text-center mb-6">
                <div className="text-5xl mb-4">💼</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Job Description</h3>
                <p className="text-gray-600 text-sm">Upload the job description (PDF)</p>
              </div>

              {jdDoc ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-green-600 text-2xl">✓</span>
                      <div>
                        <p className="font-medium text-gray-900">{jdDoc.fileName}</p>
                        <p className="text-sm text-gray-600">
                          {new Date(jdDoc.uploadedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDelete(jdDoc.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ) : (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-4">
                  <p className="text-gray-500 mb-2">No job description uploaded</p>
                </div>
              )}

              <label className="btn-primary w-full cursor-pointer text-center block">
                {uploading.job_description ? 'Uploading...' : jdDoc ? 'Replace Job Description' : 'Upload Job Description'}
                <input
                  type="file"
                  accept=".pdf"
                  onChange={(e) => handleFileUpload(e, 'job_description')}
                  disabled={uploading.job_description}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        )}

        {/* Start Interview Button */}
        <div className="text-center">
          <button
            onClick={handleStartInterview}
            disabled={!resumeDoc || !jdDoc}
            className="btn-primary text-lg px-12 py-4 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {resumeDoc && jdDoc ? '🚀 Start AI Interview' : '⚠️ Upload Both Documents to Start'}
          </button>
          {resumeDoc && jdDoc && (
            <p className="mt-4 text-gray-600">
              Ready to start? Click above to begin your AI-powered interview!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Upload;
