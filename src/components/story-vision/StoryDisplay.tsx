"use client";

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles } from 'lucide-react';

interface StoryDisplayProps {
  story: string;
}

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
      staggerChildren: 0.005,
    },
  },
};

const charVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export function StoryDisplay({ story }: StoryDisplayProps) {
  if (!story) return null;

  const characters = story.split('');

  return (
    <motion.div
      className="w-full max-w-md"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="bg-gradient-to-br from-card to-primary/10 border-accent/30 shadow-lg shadow-accent/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl font-bold">
            <Sparkles className="text-accent" />
            Your Story
          </CardTitle>
        </CardHeader>
        <CardContent>
          <motion.p
            className="text-foreground/90 leading-relaxed text-base"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            aria-label={story}
          >
            {characters.map((char, index) => (
              <motion.span key={index} variants={charVariants}>
                {char}
              </motion.span>
            ))}
          </motion.p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
