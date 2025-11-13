
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ieltsQuestions } from './constants/ieltsQuestions';
import type { IELTSQuestion } from './types';
import QuestionDisplay from './components/QuestionDisplay';
import ControlPanel from './components/ControlPanel';

const TOTAL_TIME = 180; // 3 minutes

const App: React.FC = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(() => Math.floor(Math.random() * ieltsQuestions.length));
  const [timeLeft, setTimeLeft] = useState<number>(TOTAL_TIME);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [audioURL, setAudioURL] = useState<string | null>(null);
  const [permissionError, setPermissionError] = useState<boolean>(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const selectNewQuestion = useCallback(() => {
    setCurrentQuestionIndex(prevIndex => {
      let newIndex;
      do {
        newIndex = Math.floor(Math.random() * ieltsQuestions.length);
      } while (newIndex === prevIndex);
      return newIndex;
    });
  }, []);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
      mediaRecorderRef.current.stop();
    }
  }, []);

  useEffect(() => {
    setTimeLeft(TOTAL_TIME);
    setAudioURL(null);
    if(isRecording) {
      stopRecording();
      setIsRecording(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentQuestionIndex]);
  
  useEffect(() => {
    const intervalId = setInterval(() => {
      setTimeLeft(prevTime => {
        if (prevTime <= 1) {
          clearInterval(intervalId);
          selectNewQuestion();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);
  
    return () => clearInterval(intervalId);
  }, [currentQuestionIndex, selectNewQuestion]);

  const handleStartRecording = async () => {
    setPermissionError(false);
    setAudioURL(null);
    audioChunksRef.current = [];

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const audioUrl = URL.createObjectURL(audioBlob);
        setAudioURL(audioUrl);
        // Clean up stream tracks to turn off microphone indicator
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      setPermissionError(true);
    }
  };

  const handleStopRecording = () => {
    stopRecording();
    setIsRecording(false);
  };

  const handleRecordToggle = () => {
    if (isRecording) {
      handleStopRecording();
    } else {
      handleStartRecording();
    }
  };

  const handleDownload = () => {
    if (!audioURL) return;
    const a = document.createElement('a');
    a.href = audioURL;
    a.download = `ielts-practice-recording-${new Date().toISOString()}.webm`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };
  
  const currentQuestion: IELTSQuestion = ieltsQuestions[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4 lg:p-8">
      <header className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-white">IELTS Speaking Practice</h1>
        <p className="text-slate-400 mt-2 text-lg">Hone your speaking skills with timed questions and recording.</p>
      </header>

      <main className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
          <QuestionDisplay question={currentQuestion} />
        </div>
        <div className="lg:col-span-2">
          <ControlPanel 
            timeLeft={timeLeft}
            isRecording={isRecording}
            audioURL={audioURL}
            permissionError={permissionError}
            onRecordToggle={handleRecordToggle}
            onDownload={handleDownload}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
