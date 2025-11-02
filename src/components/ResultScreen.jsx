import React from 'react';
import ReactCompareImage from 'react-compare-image';

export default function ResultScreen({ original, result, styleName, onReset }) {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = result.resultUrl;
    link.download = `picoart-${styleName}-${Date.now()}.jpg`;
    link.click();
  };

  return (
    <div className="result-screen">
      <h2>✨ 완성!</h2>
      <p className="subtitle">{styleName} 스타일로 변환되었습니다</p>

      {/* Before/After 슬라이더 */}
      <div className="comparison-container">
        <ReactCompareImage
          leftImage={URL.createObjectURL(original)}
          rightImage={result.resultUrl}
          sliderLineWidth={4}
          sliderLineColor="#fff"
          handleSize={50}
          hover={true}
        />
        <div className="comparison-labels">
          <span className="label-left">원본</span>
          <span className="label-right">변환</span>
        </div>
      </div>

      {/* 안내 메시지 */}
      <p className="tip">💡 슬라이더를 좌우로 드래그해서 비교해보세요!</p>

      {/* 버튼 */}
      <div className="result-actions">
        <button className="btn-download" onClick={handleDownload}>
          📥 다운로드
        </button>
        <button className="btn-reset" onClick={onReset}>
          🔄 다시 하기
        </button>
      </div>
    </div>
  );
}
