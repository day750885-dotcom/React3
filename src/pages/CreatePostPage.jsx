import React, { useState, useRef } from 'react';
import { 
  Upload, 
  X, 
  Video, 
  Image as ImageIcon, 
  Youtube, 
  Facebook, 
  Twitter, 
  CheckCircle2,
  Loader2
} from 'lucide-react';
import { cn } from '../utils/cn';
import { motion, AnimatePresence } from 'motion/react';

const CreatePostPage = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [caption, setCaption] = useState('');
  const [platforms, setPlatforms] = useState({
    youtube: false,
    facebook: false,
    x: false
  });
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const togglePlatform = (platform) => {
    setPlatforms(prev => ({ ...prev, [platform]: !prev[platform] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file || !caption || !Object.values(platforms).some(v => v)) return;

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsUploading(false);
            setIsSuccess(true);
            // Reset after 3 seconds
            setTimeout(() => {
              setIsSuccess(false);
              setFile(null);
              setPreview(null);
              setCaption('');
              setPlatforms({ youtube: false, facebook: false, x: false });
            }, 3000);
          }, 500);
          return 100;
        }
        return prev + 5;
      });
    }, 100);
  };

  const removeFile = () => {
    setFile(null);
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const isFormValid = file && caption.trim() && Object.values(platforms).some(v => v);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Create New Post</h1>
        <p className="text-text-muted">Upload your media and select where to publish.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upload Section */}
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-2xl">
            <h2 className="text-lg font-semibold mb-4">Media Content</h2>
            {!preview ? (
              <div 
                onClick={() => fileInputRef.current.click()}
                className="border-2 border-dashed border-white/10 rounded-2xl p-12 flex flex-col items-center justify-center gap-4 hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer group"
              >
                <div className="p-4 bg-accent/20 rounded-full group-hover:scale-110 transition-transform">
                  <Upload className="text-text-muted group-hover:text-primary" size={32} />
                </div>
                <div className="text-center">
                  <p className="font-medium">Click to upload or drag and drop</p>
                  <p className="text-sm text-text-muted mt-1">MP4, MOV, JPG, PNG (Max 500MB)</p>
                </div>
                <input 
                  type="file" 
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="video/*,image/*"
                  className="hidden"
                />
              </div>
            ) : (
              <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-video bg-black">
                {file?.type.startsWith('video/') ? (
                  <video src={preview} controls className="w-full h-full object-contain" />
                ) : (
                  <img src={preview} alt="Preview" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                )}
                <button 
                  onClick={removeFile}
                  className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-red-500 text-white rounded-full backdrop-blur-md transition-colors"
                >
                  <X size={18} />
                </button>
                <div className="absolute bottom-4 left-4 px-3 py-1 bg-black/50 backdrop-blur-md rounded-lg text-xs flex items-center gap-2">
                  {file?.type.startsWith('video/') ? <Video size={14} /> : <ImageIcon size={14} />}
                  {file?.name}
                </div>
              </div>
            )}
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <h2 className="text-lg font-semibold mb-4">Caption</h2>
            <textarea 
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Write your post caption here..."
              className="input-field w-full h-32 resize-none"
            />
            <div className="flex justify-between mt-2 text-xs text-text-muted">
              <span>Characters: {caption.length}</span>
              <span>AI Assistant available</span>
            </div>
          </div>
        </div>

        {/* Configuration Section */}
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-2xl">
            <h2 className="text-lg font-semibold mb-4">Select Platforms</h2>
            <div className="space-y-3">
              <button 
                onClick={() => togglePlatform('youtube')}
                className={cn(
                  "w-full flex items-center justify-between p-4 rounded-xl border transition-all",
                  platforms.youtube ? "bg-red-500/10 border-red-500/50" : "bg-accent/10 border-white/5 hover:border-white/20"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className={cn("p-2 rounded-lg", platforms.youtube ? "bg-red-500 text-white" : "bg-white/5 text-text-muted")}>
                    <Youtube size={20} />
                  </div>
                  <span className="font-medium">YouTube Shorts</span>
                </div>
                {platforms.youtube && <CheckCircle2 size={18} className="text-red-500" />}
              </button>

              <button 
                onClick={() => togglePlatform('facebook')}
                className={cn(
                  "w-full flex items-center justify-between p-4 rounded-xl border transition-all",
                  platforms.facebook ? "bg-blue-600/10 border-blue-600/50" : "bg-accent/10 border-white/5 hover:border-white/20"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className={cn("p-2 rounded-lg", platforms.facebook ? "bg-blue-600 text-white" : "bg-white/5 text-text-muted")}>
                    <Facebook size={20} />
                  </div>
                  <span className="font-medium">Facebook Reels</span>
                </div>
                {platforms.facebook && <CheckCircle2 size={18} className="text-blue-600" />}
              </button>

              <button 
                onClick={() => togglePlatform('x')}
                className={cn(
                  "w-full flex items-center justify-between p-4 rounded-xl border transition-all",
                  platforms.x ? "bg-white/10 border-white/50" : "bg-accent/10 border-white/5 hover:border-white/20"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className={cn("p-2 rounded-lg", platforms.x ? "bg-white text-black" : "bg-white/5 text-text-muted")}>
                    <Twitter size={20} />
                  </div>
                  <span className="font-medium">X (formerly Twitter)</span>
                </div>
                {platforms.x && <CheckCircle2 size={18} className="text-white" />}
              </button>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <h2 className="text-lg font-semibold mb-4">Publishing</h2>
            
            <AnimatePresence>
              {isUploading && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-6 space-y-2"
                >
                  <div className="flex justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <Loader2 className="animate-spin text-primary" size={16} />
                      Uploading to ZynkPost...
                    </span>
                    <span className="font-bold">{uploadProgress}%</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-primary"
                      initial={{ width: 0 }}
                      animate={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </motion.div>
              )}

              {isSuccess && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-xl flex items-center gap-3 text-green-400"
                >
                  <CheckCircle2 size={24} />
                  <div>
                    <p className="font-bold">Post Scheduled!</p>
                    <p className="text-xs">Your content is being distributed to selected platforms.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button 
              disabled={!isFormValid || isUploading}
              onClick={handleSubmit}
              className="btn-primary w-full py-4 text-lg flex items-center justify-center gap-2"
            >
              {isUploading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Processing...
                </>
              ) : (
                'Publish Now'
              )}
            </button>
            <p className="text-center text-xs text-text-muted mt-4">
              By clicking Publish, you agree to our Terms of Service.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePostPage;
