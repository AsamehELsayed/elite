import { useState, useRef, DragEvent } from 'react';
import { Upload, X, ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SingleImageUploadProps {
  value: File | null;
  onChange: (file: File | null) => void;
  maxSize?: number;
  existingImage?: string;
  onRemoveExisting?: () => void;
}

export default function SingleImageUpload({
  value,
  onChange,
  maxSize = 5,
  existingImage,
  onRemoveExisting,
}: SingleImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = (file: File): string | null => {
    if (!file.type.startsWith('image/')) {
      return `${file.name} is not an image file`;
    }

    if (file.size > maxSize * 1024 * 1024) {
      return `${file.name} exceeds ${maxSize}MB limit`;
    }

    return null;
  };

  const handleFile = (file: File | null) => {
    if (!file) return;

    setError('');

    const validationError = validateFile(file);
    if (validationError) {
      setError(validationError);
      return;
    }

    onChange(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const removeFile = () => {
    onChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeExistingImage = () => {
    if (onRemoveExisting) {
      onRemoveExisting();
    }
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  const hasImage = !!value || !!existingImage;

  return (
    <div className="space-y-4">
      {/* Drop Zone - Only show if no image */}
      {!hasImage && (
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={cn(
            'relative rounded-lg border-2 border-dashed p-8 text-center transition-colors',
            isDragging
              ? 'border-primary bg-primary/5'
              : 'border-muted-foreground/25 hover:border-primary/50'
          )}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileInputChange}
            className="hidden"
          />

          <div className="mx-auto flex flex-col items-center gap-4">
            <div className="rounded-full bg-muted p-4">
              <Upload className="h-8 w-8 text-muted-foreground" />
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium">
                {isDragging ? 'Drop image here' : 'Drag and drop an image here'}
              </p>
              <p className="text-xs text-muted-foreground">
                or click to browse
              </p>
              <p className="text-xs text-muted-foreground">
                Max {maxSize}MB • JPEG, PNG, GIF, or WebP
              </p>
            </div>

            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={openFileDialog}
            >
              <ImageIcon className="mr-2 h-4 w-4" />
              Select Image
            </Button>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      {/* Image Preview */}
      {hasImage && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">Category Image</p>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={openFileDialog}
            >
              <Upload className="mr-2 h-4 w-4" />
              Change Image
            </Button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileInputChange}
            className="hidden"
          />

          <div className="group relative aspect-video overflow-hidden rounded-lg border">
            {value ? (
              <img
                src={URL.createObjectURL(value)}
                alt="New category"
                className="h-full w-full object-cover"
              />
            ) : existingImage ? (
              <img
                src={existingImage}
                alt="Category"
                className="h-full w-full object-cover"
              />
            ) : null}

            <button
              type="button"
              onClick={value ? removeFile : removeExistingImage}
              className="absolute right-2 top-2 rounded-full bg-destructive p-2 opacity-0 transition-opacity group-hover:opacity-100"
            >
              <X className="h-4 w-4 text-destructive-foreground" />
            </button>

            {value && (
              <div className="absolute bottom-2 left-2 rounded bg-black/70 px-2 py-1 text-xs text-white">
                New Image
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

