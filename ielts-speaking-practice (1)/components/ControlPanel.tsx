
import React from 'react';

interface ControlPanelProps {
  timeLeft: number;
  isRecording: boolean;
  audioURL: string | null;
  permissionError: boolean;
  onRecordToggle: () => void;
  onDownload: () => void;
}

const formatTime = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
};

const RecordIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
    </svg>
);

const StopIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M6 6h12v12H6z" />
    </svg>
);

const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);


const ControlPanel: React.FC<ControlPanelProps> = ({ timeLeft, isRecording, audioURL, permissionError, onRecordToggle, onDownload }) => {
  const timerColor = timeLeft <= 30 ? 'text-red-400' : 'text-cyan-400';

  return (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg w-full flex flex-col items-center justify-center space-y-6 h-full">
      <div className="text-center">
        <p className="text-lg text-slate-400">Time Remaining</p>
        <div className={`text-7xl font-mono font-bold ${timerColor} transition-colors duration-300`}>
          {formatTime(timeLeft)}
        </div>
      </div>

      {permissionError && (
        <div className="bg-red-900/50 border border-red-500 text-red-300 px-4 py-2 rounded-md text-sm text-center">
          Microphone permission denied. Please enable it in your browser settings to use the recording feature.
        </div>
      )}
      
      <div className="flex items-center space-x-4">
        <button
          onClick={onRecordToggle}
          className={`
            flex items-center justify-center p-4 rounded-full transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800
            ${isRecording 
              ? 'bg-red-600 hover:bg-red-700 focus:ring-red-500 animate-pulse' 
              : 'bg-cyan-600 hover:bg-cyan-700 focus:ring-cyan-500'}
            text-white
          `}
          aria-label={isRecording ? 'Stop Recording' : 'Start Recording'}
        >
          {isRecording ? <StopIcon /> : <RecordIcon />}
        </button>

        <button
          onClick={onDownload}
          disabled={!audioURL}
          className="flex items-center space-x-2 bg-slate-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-800"
          aria-label="Download Recording"
        >
          <DownloadIcon />
          <span>Download</span>
        </button>
      </div>

      {audioURL && (
        <div className="w-full pt-4">
            <audio controls src={audioURL} className="w-full">
                Your browser does not support the audio element.
            </audio>
        </div>
      )}
    </div>
  );
};

export default ControlPanel;
