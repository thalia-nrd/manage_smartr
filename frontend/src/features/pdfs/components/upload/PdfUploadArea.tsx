'use client';
import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { PdfIcon } from '@/components/common/PdfIcon';
interface PdfUploadAreaProps {
  onUpload: (files: File[]) => void;
  maxFiles?: number;
  maxFileSize?: number;
  onlyDrag?: boolean;
  variant?: 'vertical' | 'horizontal';
  color?: string;
}

const PdfUploadArea = ({
  onUpload,
  maxFiles = 15,
  maxFileSize = 15,
  onlyDrag = false,
  variant = 'vertical',
  color = 'default',
}: PdfUploadAreaProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const colorClass = {
    default: {
      default: 'bg-blue-50 text-blue-300',
      active: 'bg-blue-100 text-blue-300',
    },
    blue: {
      default: 'bg-blue-100 text-blue-300',
      active: 'bg-blue-200 text-blue-300',
    },
  }[color];

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    handleFiles(files);
  };

  const handleFiles = (files: File[]) => {
    const pdfFiles = files.filter((file) => file.type === 'application/pdf');

    if (pdfFiles.length === 0) {
      alert('Please select PDF files');
      return;
    }

    const validFiles = pdfFiles.filter((file) => {
      const sizeInMB = file.size / (1024 * 1024);
      return sizeInMB <= maxFileSize;
    });

    if (validFiles.length !== pdfFiles.length) {
      alert(`File size must be ${maxFileSize}MB or less`);
      return;
    }

    if (validFiles.length > maxFiles) {
      alert(`You can upload up to ${maxFiles} files at once`);
      return;
    }

    onUpload(validFiles);
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const isVertical = variant === 'vertical';

  return (
    <div
      className={`border-2 border-dashed rounded-lg px-20 py-10 transition-colors ${
        isDragging
          ? `border-blue-500 ${colorClass?.active}`
          : `border-blue-300 ${colorClass?.default}`
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div
        className={`flex w-full ${
          isVertical ? 'flex-col gap-3' : 'flex-row gap-5'
        } justify-center items-center`}
      >
        {/* Drag & Drop Area */}
        <div className={`flex flex-col items-center min-w-40 gap-1`}>
          <h4 className="text-2xl font-extrabold">Drag & Drop</h4>
          <PdfIcon size={'md'} color="blue" />
        </div>

        {!onlyDrag && <p className="text-base font-light">or</p>}

        {/* Upload Button and Info */}
        {!onlyDrag && (
          <div className={'flex flex-col gap-2 items-center w-full'}>
            <Button
              onClick={handleButtonClick}
              size={'xl'}
              variant={'blue'}
              className="w-full"
            >
              Upload PDF
            </Button>
            <div
              className={`text-center ${
                isVertical ? 'text-lg font-medium' : 'text-sm font-normal'
              }`}
            >
              <p>Max file size: {maxFileSize}MB</p>
              <p>Max file capacity: {maxFiles}</p>
            </div>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf"
          multiple
          onChange={handleFileInput}
          className="hidden"
        />
      </div>
    </div>
  );
};

export default PdfUploadArea;
