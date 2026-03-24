"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, File, X } from "lucide-react";

interface FileUploadProps {
  onFileSelect: (file: File | null) => void;
  accept?: Record<string, string[]>;
  maxSize?: number;
  error?: string;
}

export default function FileUpload({
  onFileSelect,
  accept = {
    "application/pdf": [".pdf"],
    "image/jpeg": [".jpg", ".jpeg"],
    "image/png": [".png"],
  },
  maxSize = 10 * 1024 * 1024,
  error,
}: FileUploadProps) {
  const [file, setFile] = useState<File | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const selected = acceptedFiles[0] || null;
      setFile(selected);
      onFileSelect(selected);
    },
    [onFileSelect]
  );

  const removeFile = () => {
    setFile(null);
    onFileSelect(null);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    maxSize,
    multiple: false,
  });

  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-charcoal">
        Upload File <span className="text-gold">*</span>
      </label>

      {!file ? (
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 ${
            isDragActive
              ? "border-gold bg-gold/5"
              : error
              ? "border-error/50 bg-error/5"
              : "border-light hover:border-gold/50 bg-pale/50"
          }`}
        >
          <input {...getInputProps()} />
          <Upload
            size={32}
            className={`mx-auto mb-3 ${
              isDragActive ? "text-gold" : "text-medium"
            }`}
          />
          <p className="text-charcoal font-medium mb-1">
            {isDragActive
              ? "Drop your file here"
              : "Drag & drop your file here"}
          </p>
          <p className="text-sm text-medium">
            or{" "}
            <span className="text-gold font-medium underline underline-offset-2">
              browse files
            </span>
          </p>
          <p className="text-xs text-medium mt-2">
            PDF, JPG, or PNG — max 10MB
          </p>
        </div>
      ) : (
        <div className="flex items-center gap-3 p-4 bg-pale rounded-xl border border-light">
          <File size={24} className="text-gold shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-charcoal truncate">
              {file.name}
            </p>
            <p className="text-xs text-medium">
              {(file.size / (1024 * 1024)).toFixed(2)} MB
            </p>
          </div>
          <button
            type="button"
            onClick={removeFile}
            className="p-1 text-medium hover:text-error transition-colors"
            aria-label="Remove file"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {error && <p className="text-sm text-error">{error}</p>}
    </div>
  );
}
