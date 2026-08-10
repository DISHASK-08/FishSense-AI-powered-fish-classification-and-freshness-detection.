import React, { useState, useCallback } from 'react';
import { Upload, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface ImageUploadProps {
  onImageSelected: (image: File) => void;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onImageSelected }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const { toast } = useToast();
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleImageFile(e.target.files[0]);
    }
  }, []);

  const handleImageFile = useCallback((file: File) => {
    if (!file.type.match('image.*')) {
      toast({
        title: "Invalid file type",
        description: "Please upload an image file (JPEG, PNG, etc.)",
        variant: "destructive"
      });
      return;
    }
    
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please upload an image smaller than 5MB",
        variant: "destructive"
      });
      return;
    }
    
    const reader = new FileReader();
    reader.onload = () => {
      setPreviewUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
    
    onImageSelected(file);
  }, [onImageSelected, toast]);

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const startCamera = async () => {
    setIsCapturing(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: "environment" } 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      toast({
        title: "Camera Error",
        description: "Could not access your camera. Please check permissions.",
        variant: "destructive"
      });
      setIsCapturing(false);
    }
  };

  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        
        canvas.toBlob((blob) => {
          if (blob) {
            const file = new File([blob], "camera-capture.jpg", { type: "image/jpeg" });
            handleImageFile(file);
            
            stopCamera();
          }
        }, 'image/jpeg', 0.95);
      }
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsCapturing(false);
  };

  const resetUpload = () => {
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Upload fish image"
      />

      <canvas ref={canvasRef} className="hidden" />

      {isCapturing ? (
        <div className="relative w-full bg-black rounded-lg overflow-hidden">
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            className="w-full h-full object-contain"
          />
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-black/50 flex justify-center space-x-4">
            <Button onClick={captureImage} variant="default" className="bg-primary hover:bg-primary/90">
              Capture Image
            </Button>
            <Button onClick={stopCamera} variant="secondary">
              Cancel
            </Button>
          </div>
        </div>
      ) : previewUrl ? (
        <div className="relative">
          <Card className="p-0 overflow-hidden">
            <img 
              src={previewUrl} 
              alt="Fish preview" 
              className="w-full h-auto max-h-[500px] object-contain"
            />
          </Card>
          <div className="mt-4 flex justify-center">
            <Button onClick={resetUpload} variant="outline" className="mr-2">
              Upload Different Image
            </Button>
          </div>
        </div>
      ) : (
        <div 
          className={cn(
            "image-upload-container border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all",
            isDragging ? "border-ocean-500 bg-ocean-100/30" : "border-gray-300"
          )}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={triggerFileInput}
        >
          <div className="flex flex-col items-center justify-center py-4">
            <Upload size={48} className="text-ocean-500 mb-2" />
            <h3 className="text-lg font-medium mb-1">Upload fish image</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Drag &amp; drop or click to select
            </p>
            <div className="flex space-x-4">
              <Button variant="default" className="bg-ocean-500 hover:bg-ocean-600">
                Browse Files
              </Button>
              <Button variant="outline" onClick={(e) => {
                e.stopPropagation();
                startCamera();
              }}>
                <Camera className="mr-2 h-4 w-4" /> Take Photo
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              Supported formats: JPEG, PNG, GIF (Max 5MB)
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
