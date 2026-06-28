import { useRef, useCallback, useEffect } from 'react';

export function useAudioAnalyzer() {
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const sourceRef = useRef(null);
  const dataArrayRef = useRef(null);
  const bufferLengthRef = useRef(0);
  const isInitializedRef = useRef(false);

  const initAudio = useCallback(async (audioElement) => {
    if (isInitializedRef.current) return true;
    
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 2048;
      analyser.smoothingTimeConstant = 0.85;
      
      const source = audioCtx.createMediaElementSource(audioElement);
      source.connect(analyser);
      analyser.connect(audioCtx.destination);
      
      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      
      audioContextRef.current = audioCtx;
      analyserRef.current = analyser;
      sourceRef.current = source;
      dataArrayRef.current = dataArray;
      bufferLengthRef.current = bufferLength;
      isInitializedRef.current = true;
      
      return true;
    } catch (err) {
      console.error('Audio analyzer init failed:', err);
      return false;
    }
  }, []);

  const getFrequencyData = useCallback(() => {
    if (!analyserRef.current || !dataArrayRef.current) return null;
    analyserRef.current.getByteFrequencyData(dataArrayRef.current);
    return {
      data: dataArrayRef.current,
      bufferLength: bufferLengthRef.current,
    };
  }, []);

  const getTimeDomainData = useCallback(() => {
    if (!analyserRef.current || !dataArrayRef.current) return null;
    analyserRef.current.getByteTimeDomainData(dataArrayRef.current);
    return {
      data: dataArrayRef.current,
      bufferLength: bufferLengthRef.current,
    };
  }, []);

  const resume = useCallback(() => {
    if (audioContextRef.current?.state === 'suspended') {
      audioContextRef.current.resume();
    }
  }, []);

  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  return {
    initAudio,
    getFrequencyData,
    getTimeDomainData,
    resume,
    isInitialized: () => isInitializedRef.current,
  };
}