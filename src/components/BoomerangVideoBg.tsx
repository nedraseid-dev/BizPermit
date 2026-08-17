import React, { useEffect, useRef, useState } from 'react';

const CLOUDFRONT_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260715_090628_7052d8a6-a094-4341-a4a2-ad58493a67a9.mp4';

export const BoomerangVideoBg: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [isReady, setIsReady] = useState(false);
  const framesRef = useRef<ImageBitmap[]>([]);
  const isCapturingRef = useRef(false);
  const lastTimeRef = useRef<number>(-1);
  const frameCallbackIdRef = useRef<number | null>(null);
  const animFrameIdRef = useRef<number | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const captured: ImageBitmap[] = [];
    let offscreenCanvas: HTMLCanvasElement | null = null;
    let offscreenCtx: CanvasRenderingContext2D | null = null;

    const captureFrame = async () => {
      if (!video || video.paused || video.ended) return;

      const currentTime = video.currentTime;
      if (currentTime !== lastTimeRef.current && video.videoWidth > 0 && video.videoHeight > 0) {
        lastTimeRef.current = currentTime;

        if (!offscreenCanvas) {
          offscreenCanvas = document.createElement('canvas');
          const maxW = 960;
          const scale = Math.min(1, maxW / video.videoWidth);
          offscreenCanvas.width = Math.round(video.videoWidth * scale);
          offscreenCanvas.height = Math.round(video.videoHeight * scale);
          offscreenCtx = offscreenCanvas.getContext('2d');
        }

        if (offscreenCtx && offscreenCanvas) {
          offscreenCtx.drawImage(
            video,
            0,
            0,
            offscreenCanvas.width,
            offscreenCanvas.height
          );
          try {
            const bitmap = await createImageBitmap(offscreenCanvas);
            captured.push(bitmap);
          } catch {
            // Fallback if createImageBitmap fails
          }
        }
      }

      if (isCapturingRef.current && !video.ended) {
        if ('requestVideoFrameCallback' in video) {
          frameCallbackIdRef.current = (video as any).requestVideoFrameCallback(captureFrame);
        } else {
          animFrameIdRef.current = requestAnimationFrame(captureFrame);
        }
      }
    };

    const handlePlay = () => {
      isCapturingRef.current = true;
      if ('requestVideoFrameCallback' in video) {
        frameCallbackIdRef.current = (video as any).requestVideoFrameCallback(captureFrame);
      } else {
        animFrameIdRef.current = requestAnimationFrame(captureFrame);
      }
    };

    const handleEnded = () => {
      isCapturingRef.current = false;
      if (frameCallbackIdRef.current !== null && 'cancelVideoFrameCallback' in video) {
        (video as any).cancelVideoFrameCallback(frameCallbackIdRef.current);
      }
      if (animFrameIdRef.current !== null) {
        cancelAnimationFrame(animFrameIdRef.current);
      }

      if (captured.length > 0) {
        framesRef.current = captured;
        setIsReady(true);
      }
    };

    video.addEventListener('play', handlePlay);
    video.addEventListener('ended', handleEnded);

    // Auto-start video playback
    video.play().catch(() => {
      // Handle potential browser autoplay restrictions
    });

    return () => {
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('ended', handleEnded);
      isCapturingRef.current = false;

      if (frameCallbackIdRef.current !== null && 'cancelVideoFrameCallback' in video) {
        (video as any).cancelVideoFrameCallback(frameCallbackIdRef.current);
      }
      if (animFrameIdRef.current !== null) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
      captured.forEach((bmp) => bmp.close());
    };
  }, []);

  // Ping-pong / Boomerang animation loop at 30fps
  useEffect(() => {
    if (!isReady || framesRef.current.length === 0) return;

    const displayCanvas = canvasRef.current;
    if (!displayCanvas) return;
    const ctx = displayCanvas.getContext('2d');
    if (!ctx) return;

    const frames = framesRef.current;
    let frameIdx = 0;
    let direction = 1;

    // Set canvas resolution to match first captured frame
    const firstFrame = frames[0];
    displayCanvas.width = firstFrame.width;
    displayCanvas.height = firstFrame.height;

    const fpsInterval = 1000 / 30; // 30fps
    let lastDrawTime = performance.now();
    let animId: number;

    const render = (now: number) => {
      const elapsed = now - lastDrawTime;

      if (elapsed >= fpsInterval) {
        lastDrawTime = now - (elapsed % fpsInterval);

        ctx.clearRect(0, 0, displayCanvas.width, displayCanvas.height);
        const currentBitmap = frames[frameIdx];
        if (currentBitmap) {
          ctx.drawImage(currentBitmap, 0, 0);
        }

        frameIdx += direction;
        if (frameIdx >= frames.length - 1) {
          frameIdx = frames.length - 1;
          direction = -1;
        } else if (frameIdx <= 0) {
          frameIdx = 0;
          direction = 1;
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isReady]);

  return (
    <div className="absolute inset-0 z-0 scale-[1.15] origin-top overflow-hidden pointer-events-none">
      <video
        ref={videoRef}
        src={CLOUDFRONT_VIDEO_URL}
        muted
        playsInline
        preload="auto"
        crossOrigin="anonymous"
        className="w-full h-full object-cover object-top"
        style={{ display: isReady ? 'none' : 'block' }}
      />
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover object-top"
        style={{ display: isReady ? 'block' : 'none' }}
      />
    </div>
  );
};
