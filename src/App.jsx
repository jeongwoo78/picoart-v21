import React, { useState } from 'react';
import UploadScreen from './components/UploadScreen';
import StyleSelection from './components/StyleSelection';
import ProcessingScreen from './components/ProcessingScreen';
import ResultScreen from './components/ResultScreen';
import { processStyleTransfer } from './utils/styleTransferAPI';
import './styles/App.css';

export default function App() {
  const [screen, setScreen] = useState('upload');
  const [photo, setPhoto] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState(null);
  const [progress, setProgress] = useState('');
  const [result, setResult] = useState(null);

  const handlePhotoUpload = (file) => {
    setPhoto(file);
    setScreen('style');
  };

  const handleStyleSelect = async (style) => {
    setSelectedStyle(style);
    setScreen('processing');
    
    const apiKey = import.meta.env.VITE_REPLICATE_API_KEY;
    
    // 순수 화풍 프롬프트 사용
    const transformResult = await processStyleTransfer(
      photo,
      style.prompt,
      apiKey,
      setProgress
    );
    
    if (transformResult.success) {
      setResult(transformResult);
      setScreen('result');
    } else {
      alert('변환에 실패했습니다: ' + transformResult.error);
      setScreen('style');
    }
  };

  const handleReset = () => {
    setScreen('upload');
    setPhoto(null);
    setSelectedStyle(null);
    setProgress('');
    setResult(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎨 PicoArt</h1>
        <p>당신의 사진을 명화로</p>
      </header>

      <main className="app-main">
        {screen === 'upload' && (
          <UploadScreen onUpload={handlePhotoUpload} />
        )}
        
        {screen === 'style' && (
          <StyleSelection onSelect={handleStyleSelect} />
        )}
        
        {screen === 'processing' && (
          <ProcessingScreen 
            styleName={selectedStyle?.name}
            progress={progress}
          />
        )}
        
        {screen === 'result' && (
          <ResultScreen
            original={photo}
            result={result}
            styleName={selectedStyle?.name}
            onReset={handleReset}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>PicoArt v21 - 17개 화풍 AI 변환</p>
        <p>특허: 10-2018-0016297, 10-2018-0122600</p>
      </footer>
    </div>
  );
}
