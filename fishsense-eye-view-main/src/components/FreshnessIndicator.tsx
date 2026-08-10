
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';

export interface FreshnessData {
  overall: number; // 0-100
  eyes: number; // 0-100
  gills: number; // 0-100
  skin: number; // 0-100
  status: 'fresh' | 'moderate' | 'not-fresh';
}

interface FreshnessIndicatorProps {
  freshnessData: FreshnessData | null;
  isLoading: boolean;
}

const FreshnessIndicator: React.FC<FreshnessIndicatorProps> = ({ freshnessData, isLoading }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'fresh':
        return 'bg-fresh text-white';
      case 'moderate':
        return 'bg-moderate text-white';
      case 'not-fresh':
        return 'bg-notFresh text-white';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'fresh':
        return 'Fresh';
      case 'moderate':
        return 'Moderately Fresh';
      case 'not-fresh':
        return 'Not Fresh';
      default:
        return 'Unknown';
    }
  };

  const getProgressColor = (value: number) => {
    if (value > 75) return 'bg-fresh';
    if (value > 35) return 'bg-moderate';
    return 'bg-notFresh';
  };

  return (
    <Card className="result-card">
      <CardHeader>
        <CardTitle className="flex justify-between items-center">
          <span>Freshness Assessment</span>
          {freshnessData && (
            <Badge className={getStatusColor(freshnessData.status)}>
              {getStatusText(freshnessData.status)}
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex flex-col gap-4 animate-pulse">
            <div className="h-4 bg-muted rounded w-full"></div>
            <div className="h-4 bg-muted rounded w-full"></div>
            <div className="h-4 bg-muted rounded w-full"></div>
          </div>
        ) : freshnessData ? (
          <div className="space-y-5 freshness-indicator">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm">Overall Freshness</span>
                <span className="text-sm font-medium">{freshnessData.overall}%</span>
              </div>
              <Progress 
                value={freshnessData.overall} 
                className={`h-2 ${getProgressColor(freshnessData.overall)}`} 
              />
            </div>
            
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm">Eyes</span>
                <span className="text-sm font-medium">{freshnessData.eyes}%</span>
              </div>
              <Progress 
                value={freshnessData.eyes} 
                className={`h-2 ${getProgressColor(freshnessData.eyes)}`}
              />
            </div>
            
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm">Gills</span>
                <span className="text-sm font-medium">{freshnessData.gills}%</span>
              </div>
              <Progress 
                value={freshnessData.gills} 
                className={`h-2 ${getProgressColor(freshnessData.gills)}`}
              />
            </div>
            
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm">Skin</span>
                <span className="text-sm font-medium">{freshnessData.skin}%</span>
              </div>
              <Progress 
                value={freshnessData.skin} 
                className={`h-2 ${getProgressColor(freshnessData.skin)}`}
              />
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Capture or upload an image to analyze the fish freshness
          </p>
        )}
      </CardContent>
    </Card>
  );
};

export default FreshnessIndicator;
