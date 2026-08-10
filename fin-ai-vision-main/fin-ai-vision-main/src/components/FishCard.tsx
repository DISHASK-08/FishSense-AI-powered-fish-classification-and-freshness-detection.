
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Fish } from 'lucide-react';

interface FishCardProps {
  name: string;
  imageUrl: string;
  description: string;
}

const FishCard: React.FC<FishCardProps> = ({ name, imageUrl, description }) => {
  return (
    <Card className="overflow-hidden h-full flex flex-col">
      <div className="relative aspect-video overflow-hidden">
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={name} 
            className="w-full h-full object-cover transition-transform hover:scale-105 duration-300" 
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-ocean-100">
            <Fish className="h-12 w-12 text-ocean-500" />
          </div>
        )}
      </div>
      <CardContent className="flex-1 pt-4">
        <h3 className="text-lg font-semibold mb-1">{name}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
};

export default FishCard;
