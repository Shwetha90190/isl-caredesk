import React, { useState, useEffect } from 'react';
import { Camera, CameraOff, RotateCw, Activity, CheckCircle2, Eye } from 'lucide-react';
import Button from './Button';
import Card from './Card';
import StatusBadge from './StatusBadge';

export default function CameraCard({
  className = '',
  onStatusChange
}) {
  const [isCameraActive, setIsCameraActive] = useState(true);
  const [cameraMode, setCameraMode] = useState('user'); // 'user' (Front) or 'environment' (Back)
  const [gestureFrame, setGestureFrame] = useState(36);
  const [handsCount, setHandsCount] = useState(2);

  // Frame tick animation
  useEffect(() => {
    let interval;
    if (isCameraActive) {
      interval = setInterval(() => {
        setGestureFrame(prev => (prev >= 48 ? 12 : prev + 1));
      }, 350);
    }
    return () => clearInterval(interval);
  }, [isCameraActive]);

  const handleStartCamera = () => {
    setIsCameraActive(true);
    setHandsCount(2);
    if (onStatusChange) onStatusChange('Camera Active');
  };

  const handlePauseCamera = () => {
    setIsCameraActive(false);
    if (onStatusChange) onStatusChange('Recognition Paused');
  };

  const handleSwitchCamera = () => {
    setCameraMode(prev => (prev === 'user' ? 'environment' : 'user'));
  };

  return (
    <Card className={`space-y-4 ${className}`} padding="p-5">
      
      {/* Card Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className={`h-3 w-3 rounded-full ${
            isCameraActive ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'
          }`}></span>
          <h2 className="text-sm sm:text-base font-extrabold text-slate-900 tracking-tight">
            {isCameraActive ? 'Camera Active' : 'Recognition Paused'}
          </h2>
          <span className="hidden sm:inline text-xs font-semibold text-slate-500">
            (16:9 Vision Feed)
          </span>
        </div>

        <StatusBadge variant={isCameraActive ? 'success' : 'neutral'} dot={isCameraActive}>
          {isCameraActive ? `${handsCount} Hands Detected` : 'Standby'}
        </StatusBadge>
      </div>

      {/* 16:9 Neutral Camera Viewport with Hand Landmark Overlay */}
      <div className="relative rounded-2xl bg-slate-950 border-2 border-slate-800 overflow-hidden aspect-video flex flex-col justify-between p-4 shadow-sm select-none">
        
        {/* Top HUD Telemetry */}
        <div className="flex items-center justify-between text-white text-xs z-10">
          <div className="flex items-center gap-2 bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-700">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
            <span className="font-mono font-bold">FPS: 30.0</span>
            <span className="text-slate-400">|</span>
            <span className="text-slate-300">Frame: {gestureFrame}/48</span>
          </div>

          <div className="bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-700 text-teal-300 font-mono font-bold text-[11px]">
            Sensor: {cameraMode === 'user' ? 'Front' : 'Back'}
          </div>
        </div>

        {/* Hand Landmark Style Visual Overlay (SVG Wireframe) */}
        {isCameraActive ? (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            
            {/* Guide Framing Zone */}
            <div className="w-11/12 h-5/6 border border-teal-500/30 rounded-2xl relative flex items-center justify-center">
              
              {/* Head / Torso Landmark Guide */}
              <div className="absolute top-4 w-24 h-24 border border-teal-400/40 rounded-full flex items-center justify-center">
                <span className="text-[9px] font-mono text-teal-300/80 uppercase">Face / Head</span>
              </div>

              {/* Left Hand Landmark Box */}
              <div className="absolute left-6 bottom-6 w-28 h-28 border-2 border-teal-400 rounded-xl bg-teal-950/40 p-2 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[10px] font-mono text-teal-300">
                  <span>HAND_L</span>
                  <span>98%</span>
                </div>
                {/* Simulated 21 Landmark Nodes */}
                <div className="grid grid-cols-3 gap-2 place-items-center py-1">
                  {[1, 2, 3, 4, 5, 6].map(i => (
                    <span key={i} className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                  ))}
                </div>
                <span className="text-[9px] font-bold text-teal-200">21 Keypoints</span>
              </div>

              {/* Right Hand Landmark Box (Active Signing) */}
              <div className="absolute right-6 bottom-6 w-32 h-32 border-2 border-red-400 rounded-xl bg-red-950/40 p-2 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[10px] font-mono text-red-300">
                  <span className="font-bold">HAND_R (ACTIVE)</span>
                  <span>96%</span>
                </div>
                <div className="grid grid-cols-3 gap-2 place-items-center py-2">
                  <span className="w-2 h-2 rounded-full bg-red-400 animate-ping"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                  <span className="w-2 h-2 rounded-full bg-teal-300"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                </div>
                <span className="text-[9px] font-bold text-red-200">Gesture Tracked</span>
              </div>

            </div>

          </div>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 bg-slate-950 space-y-2">
            <CameraOff className="w-12 h-12 text-slate-600" />
            <p className="text-sm font-bold text-slate-300">Recognition Paused</p>
            <p className="text-xs text-slate-500">Click Start Camera to resume on-device vision classification</p>
          </div>
        )}

        {/* Bottom Telemetry HUD */}
        <div className="flex items-center justify-between text-white text-xs z-10 bg-slate-900/90 px-3.5 py-2 rounded-xl border border-slate-800">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            <span className="font-bold text-slate-200">Capturing gesture {gestureFrame}/48</span>
          </div>
          <span className="text-slate-400 font-mono text-[11px]">
            Engine: ISL-Lite-2.1 (0ms Latency)
          </span>
        </div>

      </div>

      {/* Control Action Buttons */}
      <div className="grid grid-cols-3 gap-2.5 pt-1">
        <Button
          variant={isCameraActive ? 'primary' : 'secondary'}
          size="md"
          icon={Camera}
          onClick={handleStartCamera}
        >
          Start Camera
        </Button>

        <Button
          variant={!isCameraActive ? 'secondary' : 'outline'}
          size="md"
          icon={CameraOff}
          onClick={handlePauseCamera}
        >
          Pause
        </Button>

        <Button
          variant="outline"
          size="md"
          icon={RotateCw}
          onClick={handleSwitchCamera}
        >
          Switch Camera
        </Button>
      </div>

    </Card>
  );
}
