
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export interface FishClassification {
  species: string;
  confidence: number;
}

interface FishClassifierProps {
  classification: FishClassification | null;
  isLoading: boolean;
}

const FishClassifier: React.FC<FishClassifierProps> = ({ classification, isLoading }) => {
  // Mock classifications for demo purposes
  const mockRelatedSpecies = [
    { name: 'Atlantic Cod', similarity: 'Medium' },
    { name: 'Pacific Hake', similarity: 'Low' }
  ];

  return (
    <Card className="result-card">
      <CardHeader>
        <CardTitle className="flex justify-between items-center">
          <span>Fish Classification</span>
          {classification && (
            <Badge variant="outline" className="text-xs">
              {(classification.confidence * 100).toFixed(1)}% confidence
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex flex-col gap-2 animate-pulse">
            <div className="h-6 bg-muted rounded w-3/4"></div>
            <div className="h-4 bg-muted rounded w-1/2 mt-2"></div>
            <div className="h-4 bg-muted rounded w-2/3 mt-1"></div>
          </div>
        ) : classification ? (
          <div>
            <h3 className="text-xl font-bold">{classification.species}</h3>
            <p className="text-sm text-muted-foreground mt-2">
              This appears to be a {classification.species.toLowerCase()} with distinctive features.
            </p>
            
            <div className="mt-4">
              <h4 className="text-sm font-medium mb-2">Similar species:</h4>
              <div className="flex flex-wrap gap-2">
                {mockRelatedSpecies.map((species, idx) => (
                  <Badge key={idx} variant="secondary" className="text-xs">
                    {species.name} ({species.similarity})
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Capture or upload an image to identify the fish species
          </p>
        )}
      </CardContent>
    </Card>
  );
};

export default FishClassifier;
