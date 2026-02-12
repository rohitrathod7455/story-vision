"use client";

import React, { useState, useCallback, useRef } from 'react';
import Image from 'next/image';
import { UploadCloud, FileImage } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface ImageUploaderProps {
  onImageUpload: (dataUrl: string) => void;
  uploadedImage: string | null;
  disabled?: boolean;
}

export function ImageUploader({ onImageUpload, uploadedImage, disabled }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          onImageUpload(e.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  }, [onImageUpload]);

  const onDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!disabled) setIsDragging(true);
  };
  const onDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };
  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };
  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (disabled) return;
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  const onFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFile(e.target.files[0]);
    }
  };

  const onAreaClick = () => {
    if (!disabled && !uploadedImage) {
      fileInputRef.current?.click();
    }
  };

  return (
    <div
      className={cn(
        "w-full max-w-md aspect-video rounded-xl border-2 border-dashed transition-all duration-300 flex justify-center items-center relative overflow-hidden group",
        isDragging ? "border-accent bg-accent/10" : "border-border hover:border-accent/80",
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
        uploadedImage ? "border-solid" : ""
      )}
      onDragEnter={onDragEnter}
      onDragLeave={onDragLeave}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onClick={onAreaClick}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={onFileSelect}
        className="hidden"
        disabled={disabled}
      />
      <AnimatePresence>
        {uploadedImage ? (
          <motion.div
            key="image"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="w-full h-full"
          >
            <Image
              src={uploadedImage}
              alt="Uploaded scene"
              layout="fill"
              objectFit="cover"
              className="rounded-xl"
            />
          </motion.div>
        ) : (
          <motion.div
            key="placeholder"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-4 text-muted-foreground"
          >
            <UploadCloud size={48} className="text-accent transition-transform duration-300 group-hover:scale-110" />
            <div className="text-center">
              <p className="font-semibold text-foreground">Drag & drop an image</p>
              <p className="text-sm">or click to browse</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {isDragging && (
        <div className="absolute inset-0 bg-accent/20 flex items-center justify-center pointer-events-none rounded-xl">
          <FileImage size={64} className="text-accent" />
        </div>
      )}
    </div>
  );
}
