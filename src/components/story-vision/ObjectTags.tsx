"use client";

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Tag } from 'lucide-react';

interface ObjectTagsProps {
  objects: string[];
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
  },
};

export function ObjectTags({ objects }: ObjectTagsProps) {
  if (!objects || objects.length === 0) {
    return null;
  }

  return (
    <div className="w-full max-w-md py-4">
      <div className="flex items-center gap-2 mb-3">
        <Tag className="text-accent" />
        <h3 className="text-lg font-semibold text-foreground">Detected Objects:</h3>
      </div>
      <motion.div
        className="flex flex-wrap gap-2"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {objects.map((obj, index) => (
          <motion.div key={index} variants={itemVariants}>
            <Badge variant="secondary" className="text-base px-3 py-1 bg-primary/20 border-primary/50 text-primary-foreground">
              {obj}
            </Badge>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
