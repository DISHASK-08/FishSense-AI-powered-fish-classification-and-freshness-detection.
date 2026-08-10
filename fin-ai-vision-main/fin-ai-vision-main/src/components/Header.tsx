
import React from 'react';
import { Fish } from 'lucide-react';

const Header = () => {
  return (
    <div className="w-full bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Fish className="h-8 w-8 text-ocean-500" />
          <div>
            <h1 className="text-xl font-bold text-ocean-900">FishVision</h1>
            <p className="text-xs text-muted-foreground">AI Fish Classification & Freshness</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-ocean-500 transition-colors">
            About
          </a>
          <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-ocean-500 transition-colors">
            How It Works
          </a>
        </div>
      </div>
    </div>
  );
};

export default Header;
