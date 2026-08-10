
import React from 'react';
import { Button } from '@/components/ui/button';
import FishClassifier, { FishClassification } from './FishClassifier';
import FreshnessIndicator, { FreshnessData } from './FreshnessIndicator';

interface ResultsViewProps {
  image: string | null;
  classification: FishClassification | null;
  freshnessData: FreshnessData | null;
  isAnalyzing: boolean;
  onReset: () => void;
}

const ResultsView: React.FC<ResultsViewProps> = ({
  image,
  classification,
  freshnessData,
  isAnalyzing,
  onReset
}) => {
  if (!image) return null;

  return (
    <div className="space-y-6">
      <div className="rounded-lg overflow-hidden border shadow-sm">
        <img 
          src={image} 
          alt="Analyzed fish" 
          className="w-full h-auto object-cover"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FishClassifier 
          classification={classification} 
          isLoading={isAnalyzing}
        />
        <FreshnessIndicator 
          freshnessData={freshnessData} 
          isLoading={isAnalyzing}
        />
      </div>

      <div className="flex justify-center">
        <Button onClick={onReset} className="mt-4">
          Analyze Another Image
        </Button>
      </div>
    </div>
  );
};

export default ResultsView;
