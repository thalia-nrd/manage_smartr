'use client';
import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { PdfIcon } from '@/components/common/PdfIcon';
interface PdfUploadAreaProps {
  onUpload: (files: File[], id?: string) => void;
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
    e.target.value = '';
  };

  const handleFiles = (files: File[]) => {
    if (files.length === 0) return;

    onUpload(files);
  };

  const isVertical = variant === 'vertical';

  return (
    <div
      className={`border-2 border-dashed rounded-lg py-5 px-2 w-full transition-colors ${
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
          isVertical ? 'flex-col gap-3 mx-auto' : 'flex-row gap-5'
        } justify-center items-center`}
      >
        {/* Drag & Drop Area */}
        <div className={`flex flex-col items-center min-w-40 gap-1`}>
          <h4 className="text-2xl font-extrabold">Drag & Drop</h4>
          <PdfIcon size={'md'} />
        </div>

        {!onlyDrag && <p className="text-base font-light">or</p>}

        {/* Upload Button and Info */}
        {!onlyDrag && (
          <div className={'flex flex-col gap-2 items-center w-full'}>
            <Button
              onClick={() => fileInputRef.current?.click()}
              size={'xl'}
              variant={'blue'}
              className="max-w-80 w-full"
              type="button"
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
