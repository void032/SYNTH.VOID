import { useEffect, useRef, useState, useCallback } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { useAudioAnalyzer } from '../hooks/useAudioAnalyzer';

const DEMO_TRACK_URL = '/SoundHelix-Song-1.mp3';

export default function WaveformVisualizer() {
  const canvasRef = useRef(null);
  const audioRef = useRef(null);
  const animFrameRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const { initAudio, getFrequencyData, resume } = useAudioAnalyzer();

  // Initialize audio on first interaction
  const handlePlay = async () => {
    if (!audioRef.current) return;
    
    if (!isPlaying) {
      const success = await initAudio(audioRef.current);
      if (success) {
        resume();
        audioRef.current.play();
        setIsPlaying(true);
      }
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  // Canvas drawing loop
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const { width, height } = canvas;
    
    // Get frequency data
    const freqData = getFrequencyData();
    
    ctx.clearRect(0, 0, width, height);
    
    if (!freqData) {
      // Draw idle waveform
      ctx.strokeStyle = 'rgba(255, 0, 110, 0.3)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < width; i++) {
        const y = height / 2 + Math.sin(i * 0.02 + Date.now() * 0.002) * 20;
        if (i === 0) ctx.moveTo(i, y);
        else ctx.lineTo(i, y);
      }
      ctx.stroke();
      animFrameRef.current = requestAnimationFrame(draw);
      return;
    }

    const { data, bufferLength } = freqData;
    const barWidth = (width / bufferLength) * 2.5;
    let x = 0;

    // Draw mirrored frequency bars
    for (let i = 0; i < bufferLength; i++) {
      const barHeight = (data[i] / 255) * (height / 2) * 0.9;
      
      // Top bars (pink)
      const gradientTop = ctx.createLinearGradient(0, height / 2 - barHeight, 0, height / 2);
      gradientTop.addColorStop(0, '#ff006e');
      gradientTop.addColorStop(1, 'rgba(255, 0, 110, 0.1)');
      
      ctx.fillStyle = gradientTop;
      ctx.fillRect(x, height / 2 - barHeight, barWidth, barHeight);

      // Bottom bars (cyan) - mirrored
      const gradientBottom = ctx.createLinearGradient(0, height / 2, 0, height / 2 + barHeight);
      gradientBottom.addColorStop(0, 'rgba(0, 245, 212, 0.1)');
      gradientBottom.addColorStop(1, '#00f5d4');
      
      ctx.fillStyle = gradientBottom;
      ctx.fillRect(x, height / 2, barWidth, barHeight);

      // Center line glow
      ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.fillRect(x, height / 2 - 0.5, barWidth, 1);

      x += barWidth + 1;
    }

    // Overlay scanline
    const scanY = (Date.now() % 3000) / 3000 * height;
    ctx.fillStyle = 'rgba(255, 0, 110, 0.05)';
    ctx.fillRect(0, scanY - 1, width, 2);

    animFrameRef.current = requestAnimationFrame(draw);
  }, [getFrequencyData]);

  useEffect(() => {
    draw();
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [draw]);

  // Time update
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    
    const updateTime = () => setCurrentTime(audio.currentTime);
    const onLoaded = () => setDuration(audio.duration);
    
    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', onLoaded);
    
    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', onLoaded);
    };
  }, []);

  const formatTime = (t) => {
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <section id="visualizer" className="relative py-24 bg-void-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
            AUDIO <span className="text-neon-pink">REACTIVE</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Real-time frequency analysis powered by the Web Audio API. 
            Every beat visualized in neon.
          </p>
        </div>

        <div className="relative bg-void-800/50 border border-void-600 rounded-lg overflow-hidden backdrop-blur-sm">
          {/* Canvas */}
          <canvas
            ref={canvasRef}
            width={1200}
            height={300}
            className="w-full h-[300px] visualizer-canvas"
          />

          {/* Controls Overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-void-950 to-transparent p-6">
            <div className="flex items-center gap-4">
              <button
                onClick={handlePlay}
                className="w-12 h-12 flex items-center justify-center rounded-full bg-neon-pink text-white hover:scale-110 transition-transform"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
              </button>

              <div className="flex-1">
                <div className="flex justify-between text-xs text-gray-400 font-mono mb-1">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
                <div className="h-1 bg-void-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-neon-pink transition-all duration-100"
                    style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                {volume > 0 ? <Volume2 className="w-4 h-4 text-gray-400" /> : <VolumeX className="w-4 h-4 text-gray-400" />}
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={(e) => {
                    setVolume(parseFloat(e.target.value));
                    if (audioRef.current) audioRef.current.volume = parseFloat(e.target.value);
                  }}
                  className="w-20 accent-neon-pink"
                />
              </div>
            </div>
          </div>
        </div>

        <audio
          ref={audioRef}
          src={DEMO_TRACK_URL}
          crossOrigin="anonymous"
          preload="metadata"
        />
      </div>
    </section>
  );
}