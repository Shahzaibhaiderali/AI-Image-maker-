import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/toaster';
import { toast } from '@/components/ui/use-toast';
import { Sparkles, Download, Share2, Heart, Wand2, Palette, Camera, Zap, Star, Wand as Magic, Brush } from 'lucide-react';

function App() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImages, setGeneratedImages] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState('realistic');
  const [selectedSize, setSelectedSize] = useState('1024x1024');

  const styles = [
    { id: 'realistic', name: 'Realistic', icon: Camera },
    { id: 'artistic', name: 'Artistic', icon: Palette },
    { id: 'anime', name: 'Anime', icon: Star },
    { id: 'digital', name: 'Digital Art', icon: Brush },
    { id: 'fantasy', name: 'Fantasy', icon: Magic },
    { id: 'cyberpunk', name: 'Cyberpunk', icon: Zap }
  ];

  const sizes = [
    { id: '512x512', name: '512×512' },
    { id: '1024x1024', name: '1024×1024' },
    { id: '1024x768', name: '1024×768' },
    { id: '768x1024', name: '768×1024' }
  ];

  const samplePrompts = [
    "A majestic dragon soaring through clouds at sunset",
    "Futuristic cityscape with neon lights and flying cars",
    "Enchanted forest with glowing mushrooms and fairy lights",
    "Steampunk robot in a Victorian laboratory",
    "Underwater palace with coral gardens and mermaids",
    "Space station orbiting a colorful nebula"
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast({
        title: "Prompt Required",
        description: "Please enter a description for your image!",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    
    // Simulate AI image generation
    setTimeout(() => {
      const newImage = {
        id: Date.now(),
        prompt: prompt,
        style: selectedStyle,
        size: selectedSize,
        url: `https://picsum.photos/${selectedSize.split('x')[0]}/${selectedSize.split('x')[1]}?random=${Date.now()}`,
        likes: 0,
        createdAt: new Date().toISOString()
      };
      
      setGeneratedImages(prev => [newImage, ...prev]);
      setIsGenerating(false);
      
      toast({
        title: "Image Generated! 🎨",
        description: "Your masterpiece is ready!"
      });
    }, 3000);
  };

  const handleLike = (imageId) => {
    setGeneratedImages(prev => 
      prev.map(img => 
        img.id === imageId 
          ? { ...img, likes: img.likes + 1 }
          : img
      )
    );
  };

  const handleDownload = (imageUrl, prompt) => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `ai-generated-${prompt.slice(0, 20).replace(/\s+/g, '-')}.jpg`;
    link.click();
    
    toast({
      title: "Download Started! 📥",
      description: "Your image is being downloaded."
    });
  };

  const handleShare = (image) => {
    if (navigator.share) {
      navigator.share({
        title: 'Check out this AI-generated image!',
        text: `Created with prompt: "${image.prompt}"`,
        url: image.url
      });
    } else {
      navigator.clipboard.writeText(image.url);
      toast({
        title: "Link Copied! 🔗",
        description: "Image URL copied to clipboard."
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl floating"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl floating" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl floating" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="container mx-auto px-4 py-8">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 neon-glow">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-5xl font-bold gradient-text">
                AI Image Creator
              </h1>
            </div>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Transform your imagination into stunning visuals with the power of artificial intelligence
            </p>
          </motion.div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 pb-12">
          {/* Generation Panel */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-4xl mx-auto mb-12"
          >
            <div className="glass-effect rounded-2xl p-8 border border-white/20">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Wand2 className="w-6 h-6 text-purple-400" />
                Create Your Masterpiece
              </h2>
              
              {/* Prompt Input */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Describe your vision
                </label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="A magical forest with glowing trees and mystical creatures..."
                  className="w-full h-32 px-4 py-3 bg-slate-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                />
              </div>

              {/* Sample Prompts */}
              <div className="mb-6">
                <p className="text-sm text-gray-400 mb-3">Try these prompts:</p>
                <div className="flex flex-wrap gap-2">
                  {samplePrompts.map((samplePrompt, index) => (
                    <button
                      key={index}
                      onClick={() => setPrompt(samplePrompt)}
                      className="px-3 py-1 text-xs bg-slate-700/50 hover:bg-slate-600/50 text-gray-300 rounded-full transition-colors"
                    >
                      {samplePrompt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Style Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Art Style
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                  {styles.map((style) => {
                    const IconComponent = style.icon;
                    return (
                      <button
                        key={style.id}
                        onClick={() => setSelectedStyle(style.id)}
                        className={`p-3 rounded-lg border transition-all ${
                          selectedStyle === style.id
                            ? 'border-purple-500 bg-purple-500/20 text-purple-300'
                            : 'border-gray-600 bg-slate-800/30 text-gray-400 hover:border-gray-500'
                        }`}
                      >
                        <IconComponent className="w-5 h-5 mx-auto mb-1" />
                        <span className="text-xs">{style.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Image Size
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {sizes.map((size) => (
                    <button
                      key={size.id}
                      onClick={() => setSelectedSize(size.id)}
                      className={`p-3 rounded-lg border transition-all ${
                        selectedSize === size.id
                          ? 'border-purple-500 bg-purple-500/20 text-purple-300'
                          : 'border-gray-600 bg-slate-800/30 text-gray-400 hover:border-gray-500'
                      }`}
                    >
                      {size.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Generate Button */}
              <Button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0 pulse-glow"
              >
                {isGenerating ? (
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="flex items-center gap-2"
                  >
                    <Sparkles className="w-5 h-5" />
                    Generating Magic...
                  </motion.div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Wand2 className="w-5 h-5" />
                    Generate Image
                  </div>
                )}
              </Button>
            </div>
          </motion.div>

          {/* Generated Images Gallery */}
          {generatedImages.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="max-w-6xl mx-auto"
            >
              <h2 className="text-3xl font-bold text-white mb-8 text-center">
                Your Creations ✨
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence>
                  {generatedImages.map((image, index) => (
                    <motion.div
                      key={image.id}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ delay: index * 0.1 }}
                      className="glass-effect rounded-xl overflow-hidden border border-white/20 hover:border-purple-500/50 transition-all group"
                    >
                      <div className="relative overflow-hidden">
                        <img
                          src={image.url}
                          alt={image.prompt}
                          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="absolute bottom-4 left-4 right-4">
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="secondary"
                                onClick={() => handleLike(image.id)}
                                className="bg-white/20 hover:bg-white/30 border-0"
                              >
                                <Heart className="w-4 h-4 mr-1" />
                                {image.likes}
                              </Button>
                              <Button
                                size="sm"
                                variant="secondary"
                                onClick={() => handleDownload(image.url, image.prompt)}
                                className="bg-white/20 hover:bg-white/30 border-0"
                              >
                                <Download className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="secondary"
                                onClick={() => handleShare(image)}
                                className="bg-white/20 hover:bg-white/30 border-0"
                              >
                                <Share2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4">
                        <p className="text-sm text-gray-300 mb-2 line-clamp-2">
                          {image.prompt}
                        </p>
                        <div className="flex justify-between items-center text-xs text-gray-500">
                          <span className="capitalize">{image.style}</span>
                          <span>{image.size}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {/* Empty State */}
          {generatedImages.length === 0 && !isGenerating && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-center py-16"
            >
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                <Palette className="w-12 h-12 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Ready to Create?
              </h3>
              <p className="text-gray-400 max-w-md mx-auto">
                Enter a prompt above and watch as AI transforms your words into stunning visual art!
              </p>
            </motion.div>
          )}
        </main>
      </div>

      <Toaster />
    </div>
  );
}

export default App;