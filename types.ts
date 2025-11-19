
export enum AppMode {
  Image = 'Image',
  Video = 'Video',
}

export enum ImageGenMode {
  TextToImage = 'TextToImage',
  ImageToImage = 'ImageToImage',
  CreativeVariations = 'CreativeVariations',
}

export enum VideoGenMode {
  TextToVideo = 'TextToVideo',
  ImageToVideo = 'ImageToVideo',
}

export enum VideoQuality {
  Fast = 'Fast',
  HighQuality = 'HighQuality',
}

export type ImageAspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:4';
export type VideoAspectRatio = '16:9' | '9:16';
export type VideoResolution = '1080p' | '720p' | '4K';
export type VideoDuration = '5s' | '10s' | '20s' | '1m' | '3m';

export interface UploadedFile {
  base64: string;
  mimeType: string;
  name: string;
}

export interface ImageVariationResult {
    prompt: string;
    images: string[];
}

export interface ImageHistoryItem {
    prompt: string; // Base prompt for variations, full prompt otherwise
    isVariation: boolean;
    results: ImageVariationResult[];
    timestamp: number;
}


export interface VideoSegment {
    url: string;
    videoObject: any; // The object from the Veo response
}

export interface VideoHistoryItem {
    prompt: string;
    segments: VideoSegment[];
    thumbnailUrls: string[];
    timestamp: number;
}
