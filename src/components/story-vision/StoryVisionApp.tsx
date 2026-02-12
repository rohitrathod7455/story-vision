"use client";

import React, { useState, useTransition } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wand2, RefreshCw } from 'lucide-react';

import { detectImageObjects } from '@/ai/flows/image-object-detection';
import { generatePersonalizedStory } from '@/ai/flows/personalized-story-generation';

import { ImageUploader } from './ImageUploader';
import { GenreSelector } from './GenreSelector';
import { ObjectTags } from './ObjectTags';
import { StoryDisplay } from './StoryDisplay';
import { LoadingIndicator } from './LoadingIndicator';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export default function StoryVisionApp() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [detectedObjects, setDetectedObjects] = useState<string[] | null>(null);
  const [selectedGenre, setSelectedGenre] = useState<string>('Adventure');
  const [generatedStory, setGeneratedStory] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [isDetecting, startDetectingTransition] = useTransition();
  const [isGenerating, startGeneratingTransition] = useTransition();
  
  const { toast } = useToast();

  const handleImageUpload = (dataUrl: string) => {
    setUploadedImage(dataUrl);
    setDetectedObjects(null);
    setGeneratedStory(null);
    setError(null);

    startDetectingTransition(async () => {
      try {
        const result = await detectImageObjects({ imageDataUri: dataUrl });
        setDetectedObjects(result.detectedObjects);
      } catch (e) {
        console.error("Error detecting objects:", e);
        setError("Could not analyze the image. Please try another one.");
        toast({
          variant: "destructive",
          title: "Object Detection Failed",
          description: "There was a problem analyzing your image. Please try again.",
        });
        setUploadedImage(null);
      }
    });
  };

  const handleGenerateStory = () => {
    if (!uploadedImage || !detectedObjects) return;
    setGeneratedStory(null);
    setError(null);

    startGeneratingTransition(async () => {
      try {
        const story = await generatePersonalizedStory({
          imageDataUri: uploadedImage,
          detectedObjects,
          genre: selectedGenre,
        });
        setGeneratedStory(story);
      } catch (e) {
        console.error("Error generating story:", e);
        setError("Could not generate a story. Please try again.");
        toast({
          variant: "destructive",
          title: "Story Generation Failed",
          description: "There was a problem creating your story. Please try again.",
        });
      }
    });
  };
  
  const handleReset = () => {
    setUploadedImage(null);
    setDetectedObjects(null);
    setGeneratedStory(null);
    setError(null);
    setSelectedGenre('Adventure');
  };

  const isLoading = isDetecting || isGenerating;
  const showUploader = !uploadedImage || isDetecting;
  const showControls = uploadedImage && !isDetecting && !generatedStory;
  const showStory = generatedStory && !isGenerating;

  return (
    <div className="w-full max-w-md flex flex-col items-center gap-6">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">
          StoryVision AI
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Turn your images into captivating stories.
        </p>
      </motion.div>
      
      <div className="relative w-full">
        <ImageUploader
          onImageUpload={handleImageUpload}
          uploadedImage={uploadedImage}
          disabled={isLoading || !!generatedStory}
        />
        <AnimatePresence>
          {isDetecting && <LoadingIndicator text="Analyzing Image..." />}
          {isGenerating && <LoadingIndicator text="Weaving a Tale..." />}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {detectedObjects && !generatedStory && (
          <motion.div
            className="w-full flex flex-col gap-4 items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <ObjectTags objects={detectedObjects} />
            <GenreSelector
              selectedGenre={selectedGenre}
              onGenreChange={setSelectedGenre}
              disabled={isLoading}
            />
            <Button
              onClick={handleGenerateStory}
              disabled={isLoading}
              size="lg"
              className="w-full max-w-md bg-accent hover:bg-accent/90 text-lg font-bold h-14"
            >
              <Wand2 className="mr-2" />
              Generate Story
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {generatedStory && (
          <motion.div
            className="w-full flex flex-col gap-4 items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <StoryDisplay story={generatedStory} />
            <Button
              onClick={handleReset}
              variant="outline"
              size="lg"
              className="w-full max-w-md h-12"
            >
              <RefreshCw className="mr-2" />
              Start a New Story
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
