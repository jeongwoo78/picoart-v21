import React, { useState } from 'react';
import { artStyles, styleCategories } from '../data/artStyles';

export default function StyleSelection({ onSelect }) {
  const [activeCategory, setActiveCategory] = useState('movements');

  const filteredStyles = artStyles.filter(style => style.category === activeCategory);

  return (
    <div className="style-selection">
      <h2>🎨 화풍 선택</h2>
      <p className="subtitle">17개 화풍 중 하나를 선택하세요</p>
      
      {/* 카테고리 탭 */}
      <div className="category-tabs">
        <button
          className={`category-tab ${activeCategory === 'movements' ? 'active' : ''}`}
          onClick={() => setActiveCategory('movements')}
        >
          🎨 미술 사조 (9)
        </button>
        <button
          className={`category-tab ${activeCategory === 'masters' ? 'active' : ''}`}
          onClick={() => setActiveCategory('masters')}
        >
          ✨ 거장 (5)
        </button>
        <button
          className={`category-tab ${activeCategory === 'oriental' ? 'active' : ''}`}
          onClick={() => setActiveCategory('oriental')}
        >
          🎎 동양화 (3)
        </button>
      </div>
      
      {/* 화풍 그리드 */}
      <div className="styles-grid">
        {filteredStyles.map(style => (
          <button
            key={style.id}
            className="style-card"
            onClick={() => onSelect(style)}
            style={{ borderColor: style.color }}
          >
            <div className="style-icon">{style.icon}</div>
            <div className="style-header" style={{ backgroundColor: style.color + '20' }}>
              <h3>{style.name}</h3>
              <span className="style-name-en">{style.nameEn}</span>
            </div>
            <p className="style-description">{style.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
