import { useRef, useState } from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';
import { fileToBase64 } from '../../utils/fileToBase64';
import { resolveImageUrl } from '../../utils/resolveImageUrl';

export default function ImageUpload({
  id = 'image-upload',
  label = 'Upload Image',
  existingImagePath = '',
  previewDataUrl = '',
  fileName = '',
  onChange,
  onClear,
  error = '',
}) {
  const inputRef = useRef(null);
  const [localError, setLocalError] = useState('');

  const resolvedExisting = resolveImageUrl(existingImagePath);
  const displayPreview = previewDataUrl || resolvedExisting;
  const combinedError = error || localError;

  const handleFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLocalError('');
    try {
      const converted = await fileToBase64(file);
      onChange?.(converted);
    } catch (err) {
      setLocalError(err?.message || 'Unable to process selected image.');
    } finally {
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    }
  };

  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>

      <div className="image-upload-box">
        {displayPreview ? (
          <div className="image-upload-preview">
            <img src={displayPreview} alt={fileName || 'Selected preview'} />
            <div className="image-upload-preview__meta">
              <span className="image-upload-preview__name">
                {fileName || (existingImagePath ? 'Current uploaded image' : 'Image ready')}
              </span>
              <div className="image-upload-preview__actions">
                <button
                  type="button"
                  className="admin-btn admin-btn--secondary admin-btn--sm"
                  onClick={() => inputRef.current?.click()}
                >
                  Change Image
                </button>
                {onClear && (
                  <button
                    type="button"
                    className="admin-btn admin-btn--ghost-danger admin-btn--sm"
                    onClick={() => {
                      setLocalError('');
                      onClear();
                    }}
                  >
                    <Trash2 size={14} aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className="image-upload-dropzone"
            onClick={() => inputRef.current?.click()}
          >
            <ImagePlus size={24} aria-hidden="true" />
            <span>Click to select an image (JPG, PNG, WEBP, max 5 MB)</span>
          </button>
        )}

        <input
          ref={inputRef}
          id={id}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="sr-only"
          onChange={handleFileSelect}
        />
      </div>

      {combinedError && <span className="form-error">{combinedError}</span>}
    </div>
  );
}
