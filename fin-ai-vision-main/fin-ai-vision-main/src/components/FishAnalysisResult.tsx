
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, XCircle, AlertCircle, ThermometerSun, Fish } from 'lucide-react';

export interface FishSpecies {
  name: string;
  confidence: number;
}

export interface FreshnessAnalysis {
  status: 'fresh' | 'acceptable' | 'spoiled';
  confidence: number;
  estimatedTimeRemaining?: string;
  indicators: {
    eyeClarity?: string;
    gillColor?: string;
    skinTexture?: string;
    smell?: string;
  };
}

interface FishAnalysisResultProps {
  isAnalyzing: boolean;
  species?: FishSpecies[];
  freshness?: FreshnessAnalysis;
}

const FishAnalysisResult: React.FC<FishAnalysisResultProps> = ({
  isAnalyzing,
  species,
  freshness
}) => {
  if (isAnalyzing) {
    return (
      <Card className="w-full">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Analyzing Image...</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Species Detection</span>
              <div className="animate-pulse-opacity">
                <Badge variant="secondary">Processing</Badge>
              </div>
            </div>
            <Progress value={45} className="h-2" />
            
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Freshness Analysis</span>
              <div className="animate-pulse-opacity">
                <Badge variant="secondary">Processing</Badge>
              </div>
            </div>
            <Progress value={25} className="h-2" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!species || !freshness) {
    return null;
  }

  const topSpecies = species[0];
  
  // Helper function to get status icon
  const getFreshnessIcon = () => {
    switch (freshness.status) {
      case 'fresh':
        return <CheckCircle2 className="h-6 w-6 text-green-500" />;
      case 'acceptable':
        return <AlertCircle className="h-6 w-6 text-amber-500" />;
      case 'spoiled':
        return <XCircle className="h-6 w-6 text-coral-500" />;
      default:
        return null;
    }
  };
  
  // Helper function to get status color
  const getFreshnessColor = () => {
    switch (freshness.status) {
      case 'fresh':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'acceptable':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'spoiled':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return '';
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg flex items-center">
              <Fish className="mr-2 h-5 w-5 text-ocean-500" />
              Fish Species
            </CardTitle>
            <Badge variant="outline" className="text-ocean-700 bg-ocean-50 border-ocean-200">
              AI Prediction
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold">{topSpecies.name}</h3>
                <span className="text-sm font-medium">
                  {Math.round(topSpecies.confidence * 100)}% confidence
                </span>
              </div>
              <Progress value={topSpecies.confidence * 100} className="h-2" />
            </div>
            
            {species.slice(1, 3).map((fish, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm text-muted-foreground">{fish.name}</h4>
                  <span className="text-xs text-muted-foreground">
                    {Math.round(fish.confidence * 100)}%
                  </span>
                </div>
                <Progress value={fish.confidence * 100} className="h-1.5" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg flex items-center">
              <ThermometerSun className="mr-2 h-5 w-5 text-ocean-500" />
              Freshness Analysis
            </CardTitle>
            <div className={`px-3 py-1 rounded-full text-xs font-medium ${getFreshnessColor()}`}>
              {freshness.status.charAt(0).toUpperCase() + freshness.status.slice(1)}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center mb-4">
            {getFreshnessIcon()}
            <div className="ml-3">
              <h3 className="font-medium">
                {freshness.status === 'fresh' && 'This fish appears to be fresh'}
                {freshness.status === 'acceptable' && 'This fish is acceptable but not optimal'}
                {freshness.status === 'spoiled' && 'This fish shows signs of spoilage'}
              </h3>
              {freshness.estimatedTimeRemaining && (
                <p className="text-sm text-muted-foreground">
                  Estimated freshness remaining: {freshness.estimatedTimeRemaining}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4">
            {freshness.indicators.eyeClarity && (
              <div className="p-3 rounded-lg bg-secondary">
                <h4 className="text-xs font-medium mb-1">Eye Clarity</h4>
                <p className="text-sm">{freshness.indicators.eyeClarity}</p>
              </div>
            )}
            
            {freshness.indicators.gillColor && (
              <div className="p-3 rounded-lg bg-secondary">
                <h4 className="text-xs font-medium mb-1">Gill Color</h4>
                <p className="text-sm">{freshness.indicators.gillColor}</p>
              </div>
            )}
            
            {freshness.indicators.skinTexture && (
              <div className="p-3 rounded-lg bg-secondary">
                <h4 className="text-xs font-medium mb-1">Skin Texture</h4>
                <p className="text-sm">{freshness.indicators.skinTexture}</p>
              </div>
            )}
            
            {freshness.indicators.smell && (
              <div className="p-3 rounded-lg bg-secondary">
                <h4 className="text-xs font-medium mb-1">Smell (Est.)</h4>
                <p className="text-sm">{freshness.indicators.smell}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FishAnalysisResult;
