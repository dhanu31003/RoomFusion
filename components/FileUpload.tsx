import React, { useRef } from 'react';

interface FileUploadProps {
  onFileChange: (file: File | null) => void;
  previewUrl: string | null;
}

const UploadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-400 group-hover:text-indigo-500 transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
    </svg>
);


export const FileUpload: React.FC<FileUploadProps> = ({ onFileChange, previewUrl }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    onFileChange(file);
  };
  
  const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
  };
  
  const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0] || null;
    onFileChange(file);
    if (fileInputRef.current) {
        fileInputRef.current.files = event.dataTransfer.files;
    }
  };

  return (
    <div className="w-full">
      <label 
        htmlFor="file-upload" 
        className="group relative flex flex-col items-center justify-center w-full h-64 bg-white border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-slate-50 hover:border-indigo-400 transition-all duration-300 ease-in-out overflow-hidden"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        {previewUrl ? (
            <img src={previewUrl} alt="Preview" className="h-full w-full object-contain" />
        ) : (
            <div className="flex flex-col items-center justify-center text-center p-4 transition-transform duration-300 group-hover:scale-105">
                <UploadIcon />
                <p className="mt-2 text-sm text-gray-500"><span className="font-semibold text-indigo-600">Click to upload</span> or drag and drop</p>
                <p className="text-xs text-gray-500">JPG, PNG, or JPEG</p>
            </div>
        )}
        <input
          id="file-upload"
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept="image/jpeg, image/png, image/jpg"
          onChange={handleFileSelect}
        />
      </label>
    </div>
  );
};