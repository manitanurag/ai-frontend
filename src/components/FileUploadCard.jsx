const FileUploadCard = ({ 
  title, 
  icon, 
  description, 
  file, 
  uploading, 
  onUpload, 
  onDelete 
}) => {
  return (
    <div className="card">
      <div className="text-center mb-6">
        <div className="text-5xl mb-4">{icon}</div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>

      {file ? (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-green-600 text-2xl">✓</span>
              <div>
                <p className="font-medium text-gray-900">{file.fileName}</p>
                <p className="text-sm text-gray-600">
                  {new Date(file.uploadedAt).toLocaleDateString()}
                </p>
              </div>
            </div>
            <button
              onClick={() => onDelete(file.id)}
              className="text-red-600 hover:text-red-700 text-sm font-medium"
            >
              Delete
            </button>
          </div>
        </div>
      ) : (
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-4">
          <p className="text-gray-500">No file uploaded</p>
        </div>
      )}

      <label className="btn-primary w-full cursor-pointer text-center block">
        {uploading ? 'Uploading...' : file ? `Replace ${title}` : `Upload ${title}`}
        <input
          type="file"
          accept=".pdf"
          onChange={onUpload}
          disabled={uploading}
          className="hidden"
        />
      </label>
    </div>
  );
};

export default FileUploadCard;
