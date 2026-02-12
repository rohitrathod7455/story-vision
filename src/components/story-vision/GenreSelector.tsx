"use client";

import * as React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { BookMarked } from 'lucide-react';

type Genre = 'Horror' | 'Fairy Tale' | 'Sci-Fi' | 'Comedy' | 'Mystery' | 'Fantasy' | 'Romance' | 'Adventure';

const genres: Genre[] = [
  'Adventure',
  'Comedy',
  'Fairy Tale',
  'Fantasy',
  'Horror',
  'Mystery',
  'Romance',
  'Sci-Fi',
];

interface GenreSelectorProps {
  selectedGenre: string;
  onGenreChange: (genre: string) => void;
  disabled?: boolean;
}

export function GenreSelector({ selectedGenre, onGenreChange, disabled }: GenreSelectorProps) {
  return (
    <div className="w-full max-w-md">
      <Select onValueChange={onGenreChange} defaultValue={selectedGenre} disabled={disabled}>
        <SelectTrigger className="w-full text-base h-12">
          <div className="flex items-center gap-2">
            <BookMarked className="text-accent" />
            <SelectValue placeholder="Select a story vibe..." />
          </div>
        </SelectTrigger>
        <SelectContent>
          {genres.map((genre) => (
            <SelectItem key={genre} value={genre}>
              {genre}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
