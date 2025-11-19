import React, { useState, useMemo, useEffect, useRef } from 'react';
import ImageGenerator from './components/ImageGenerator';
import VideoGenerator from './components/VideoGenerator';
import { AppMode, ImageHistoryItem, VideoHistoryItem, VideoSegment } from './types';
import { MagicWandIcon, XIcon, ChevronLeftIcon, ChevronRightIcon } from './components/icons';

type CombinedHistoryItem = (ImageHistoryItem & { type: 'image' }) | (VideoHistoryItem & { type: 'video' });

// This is the shape the ViewerModal expects for images
interface ViewableImageItem {
    type: 'image';
    prompt: string;
    images: string[];
    timestamp: number;
}

type ViewableItem = ViewableImageItem | (VideoHistoryItem & { type: 'video' });


interface ViewerModalProps {
    isOpen: boolean;
    onClose: () => void;
    item: ViewableItem | null;
    startIndex: number;
}

const ViewerModal: React.FC<ViewerModalProps> = ({ isOpen, onClose, item, startIndex }) => {
    const [currentIndex, setCurrentIndex] = useState(startIndex);
    const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

    useEffect(() => {
        setCurrentIndex(startIndex);
    }, [item, startIndex]);
    
    if (!isOpen || !item) return null;

    const isImage = item.type === 'image';
    const items = isImage ? (item as ViewableImageItem).images : (item as VideoHistoryItem).segments;
    const totalItems = items.length;

    useEffect(() => {
        if (!isImage) {
            videoRefs.current = videoRefs.current.slice(0, (item as VideoHistoryItem).segments.length);
        }
    }, [items, isImage, item]);

    const playNextSegment = (index: number) => {
        const videoItem = item as VideoHistoryItem;
        const nextIndex = (index + 1) % videoItem.segments.length;
        const nextVideo = videoRefs.current[nextIndex];
        
        // Hide all videos
        videoRefs.current.forEach(v => {
            if (v) v.style.display = 'none';
        });

        // Show and play next video
        if (nextVideo) {
            nextVideo.style.display = 'block';
            nextVideo.play();
        }
    };


    const handlePrev = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentIndex(prev => (prev > 0 ? prev - 1 : totalItems - 1));
    };

    const handleNext = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentIndex(prev => (prev < totalItems - 1 ? prev + 1 : 0));
    };
    
    const currentItemSrc = isImage
        ? `data:image/jpeg;base64,${(items as string[])[currentIndex]}`
        : ''; // Video src is handled in the element mapping

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
            <div className="bg-gray-900 border border-purple-500/30 rounded-2xl w-full max-w-5xl max-h-[90vh] flex flex-col shadow-2xl shadow-purple-900/20 relative" onClick={e => e.stopPropagation()}>
                 <header className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-20 bg-gradient-to-b from-black/50 to-transparent">
                    <span className="text-white font-semibold bg-black/50 px-3 py-1 rounded-full text-sm">
                        {isImage ? `${currentIndex + 1} / ${totalItems}` : `${(item as VideoHistoryItem).segments.length}-part vision`}
                    </span>
                    <button onClick={onClose} className="p-2 text-gray-300 hover:text-white bg-black/50 rounded-full transition-colors">
                        <XIcon className="w-6 h-6" />
                    </button>
                </header>
                
                <div className="flex-1 flex items-center justify-center relative h-full min-h-0">
                    {totalItems > 1 && isImage && (
                        <button onClick={handlePrev} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-black/40 hover:bg-black/70 text-white rounded-full transition-all">
                            <ChevronLeftIcon className="w-8 h-8" />
                        </button>
                    )}

                    <div className="w-full h-full flex items-center justify-center p-4 pt-16">
                        {isImage ? (
                            <img src={currentItemSrc} alt={`Full-size view ${currentIndex + 1}`} className="max-w-full max-h-full object-contain rounded-lg" />
                        ) : (
                            <div className="max-w-full max-h-full relative">
                                {(item as VideoHistoryItem).segments.map((segment, index) => (
                                     <video
                                        key={segment.url}
                                        ref={el => videoRefs.current[index] = el}
                                        src={segment.url}
                                        controls
                                        autoPlay={index === 0}
                                        muted
                                        playsInline
                                        onEnded={() => playNextSegment(index)}
                                        className="max-w-full max-h-full rounded-lg"
                                        style={{ display: index === 0 ? 'block' : 'none' }}
                                    />
                                ))}
                            </div>
                        )}
                    </div>

                    {totalItems > 1 && isImage && (
                        <button onClick={handleNext} className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-black/40 hover:bg-black/70 text-white rounded-full transition-all">
                            <ChevronRightIcon className="w-8 h-8" />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};


const App: React.FC = () => {
    const [mode, setMode] = useState<AppMode>(AppMode.Image);
    const [imageHistory, setImageHistory] = useState<ImageHistoryItem[]>([]);
    const [videoHistory, setVideoHistory] = useState<VideoHistoryItem[]>([]);
    const [viewerState, setViewerState] = useState<{ item: ViewableItem; startIndex: number } | null>(null);

    const handleDeleteItem = (timestamp: number) => {
        setImageHistory(prev => prev.filter(item => item.timestamp !== timestamp));
        setVideoHistory(prev => prev.filter(item => item.timestamp !== timestamp));
    };

    const handleViewItem = (item: CombinedHistoryItem, index: number = 0) => {
        if (item.type === 'image') {
            const flatImages = item.results.flatMap(r => r.images);
            const viewerReadyItem: ViewableImageItem = {
                type: 'image',
                prompt: item.prompt,
                images: flatImages,
                timestamp: item.timestamp,
            };
            setViewerState({ item: viewerReadyItem, startIndex: index });
        } else {
            setViewerState({ item, startIndex: index });
        }
    };


    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 font-sans bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
            <ViewerModal 
                isOpen={!!viewerState}
                onClose={() => setViewerState(null)}
                item={viewerState?.item ?? null}
                startIndex={viewerState?.startIndex ?? 0}
            />
            <header className="text-center py-8 md:py-12 border-b border-purple-500/20">
                <div className="flex items-center justify-center gap-4">
                    <MagicWandIcon className="w-10 h-10 text-purple-400" />
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">ImagineReal</h1>
                        <p className="text-lg text-purple-300 mt-1">High-Quality AI Media Generation</p>
                    </div>
                </div>
            </header>
            
            <main>
                <div className="flex justify-center my-8">
                    <div className="bg-gray-800/80 backdrop-blur-sm border border-purple-500/20 rounded-full p-1.5 flex items-center space-x-2 shadow-lg">
                        <button
                            onClick={() => setMode(AppMode.Image)}
                            className={`px-6 py-2 text-md font-semibold rounded-full transition-all duration-300 ${
                                mode === AppMode.Image ? 'bg-purple-600 text-white shadow-md' : 'text-gray-300 hover:bg-gray-700/50'
                            }`}
                        >
                            create image
                        </button>
                        <button
                            onClick={() => setMode(AppMode.Video)}
                            className={`px-6 py-2 text-md font-semibold rounded-full transition-all duration-300 ${
                                mode === AppMode.Video ? 'bg-purple-600 text-white shadow-md' : 'text-gray-300 hover:bg-gray-700/50'
                            }`}
                        >
                            create video
                        </button>
                    </div>
                </div>
                
                {mode === AppMode.Image ? (
                    <ImageGenerator 
                        history={imageHistory} 
                        setHistory={setImageHistory} 
                        onDeleteItem={handleDeleteItem} 
                        onViewItem={handleViewItem} 
                    />
                ) : (
                    <VideoGenerator 
                        history={videoHistory} 
                        setHistory={setVideoHistory} 
                        onDeleteItem={handleDeleteItem}
                        onViewItem={handleViewItem}
                    />
                )}
            </main>

            <footer className="text-center py-6 mt-12 border-t border-purple-500/20">
            </footer>
        </div>
    );
};

export default App;