import { useState, useRef } from 'react';
import { Upload, X } from 'lucide-react';

export default function ImageUploader({ files, onChange }) {
  const [dragover, setDragover] = useState(false);
  const inputRef = useRef();

  const handleFiles = (newFiles) => {
    const imageFiles = Array.from(newFiles).filter((f) =>
      f.type.startsWith('image/')
    );
    onChange([...files, ...imageFiles]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragover(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragover(true);
  };

  const handleDragLeave = () => setDragover(false);

  const removeFile = (index) => {
    onChange(files.filter((_, i) => i !== index));
  };

  return (
    <div>
      <div
        className={`upload-zone ${dragover ? 'dragover' : ''}`}
        onClick={() => inputRef.current.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <div className="upload-zone-icon">
          <Upload size={32} />
        </div>
        <div className="upload-zone-text">
          Drop images here or click to browse
        </div>
        <div className="upload-zone-hint">
          Supports JPG, PNG, WebP. Max 10 images.
        </div>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*"
          style={{ display: 'none' }}
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {files.length > 0 && (
        <div className="image-preview-grid">
          {files.map((file, index) => (
            <div key={index} className="image-preview-item">
              <img src={URL.createObjectURL(file)} alt={`Preview ${index + 1}`} />
              <button
                className="image-preview-remove"
                onClick={() => removeFile(index)}
                type="button"
              >
                <X size={14} />
              </button>
              {index === 0 && (
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'rgba(99,102,241,0.85)',
                    color: '#fff',
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    padding: '3px 0',
                    textAlign: 'center',
                  }}
                >
                  Primary
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
