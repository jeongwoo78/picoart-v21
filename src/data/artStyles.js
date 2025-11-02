// PicoArt v21 - 17개 화풍 정의 (원안)
// 9개 사조 (그리스·로마~표현주의) + 5명 거장 + 3개 동양화

export const styleCategories = {
  movements: '미술 사조',
  masters: '거장',
  oriental: '동양화'
};

export const artStyles = [
  // ========== 9개 미술 사조 (원안) ==========
  
  {
    id: 'greek-roman',
    category: 'movements',
    name: '그리스·로마',
    nameEn: 'Greek & Roman Art',
    description: '이상적인 균형과 조화',
    prompt: 'Classical Greek and Roman art style painting, idealized perfect human proportions with harmonious balance, marble-like smooth elegant rendering, sculptural three-dimensional forms, neoclassical beauty and symmetry, serene dignified atmosphere, soft diffused lighting on classical features, painted in ancient Greek and Roman classical masterpiece quality',
    color: '#E8DCC4',
    icon: '🏛️'
  },
  {
    id: 'byzantine-islamic',
    category: 'movements',
    name: '비잔틴·이슬람',
    nameEn: 'Byzantine & Islamic Art',
    description: '황금빛 장식과 기하학',
    prompt: 'Byzantine and Islamic decorative art style painting, rich golden ornamental patterns, intricate geometric arabesque designs, flat iconic figures with spiritual symbolism, luxurious mosaic-like surfaces with jewel tones, symmetrical elaborate details, sacred mystical atmosphere, painted in Byzantine icon and Islamic miniature masterpiece quality',
    color: '#D4AF37',
    icon: '🕌'
  },
  {
    id: 'renaissance',
    category: 'movements',
    name: '르네상스',
    nameEn: 'Renaissance',
    description: '완벽한 조화와 이상미',
    prompt: 'Classical Renaissance painting style, realistic balanced proportions with perfect anatomy, harmonious elegant composition with mathematical perspective, soft subtle sfumato lighting technique, natural refined beauty and grace, gentle transitions and blended edges, humanistic ideal forms, painted in 15th-16th century Italian Renaissance masterpiece quality',
    color: '#8B7355',
    icon: '🎨'
  },
  {
    id: 'baroque',
    category: 'movements',
    name: '바로크',
    nameEn: 'Baroque',
    description: '화려하고 극적인 연출',
    prompt: 'Grand Baroque painting style, dramatic tenebrism with strong chiaroscuro contrast between light and shadow, rich vibrant colors with golden tones, ornate elaborate details and theatrical composition, dynamic diagonal movement and energy, luxurious textures of fabrics and materials, emotional intensity, painted in 17th century Baroque masterpiece quality',
    color: '#8B4513',
    icon: '👑'
  },
  {
    id: 'rococo',
    category: 'movements',
    name: '로코코',
    nameEn: 'Rococo',
    description: '우아하고 경쾌한 장식',
    prompt: 'Elegant Rococo painting style, delicate ornamental decorations with soft pastel colors, playful romantic atmosphere with light airy composition, graceful curved lines and asymmetrical designs, intimate charming scenes, luxurious refined details, joyful carefree spirit, painted in 18th century French Rococo masterpiece quality',
    color: '#FFB6C1',
    icon: '🌸'
  },
  {
    id: 'romanticism',
    category: 'movements',
    name: '낭만주의',
    nameEn: 'Romanticism',
    description: '감성과 숭고한 아름다움',
    prompt: 'Dramatic Romantic painting style, sublime emotional atmosphere with heroic grandeur, rich deep colors and dramatic chiaroscuro lighting, idealized beauty with passionate intensity, dramatic stormy skies and natural forces, theatrical composition emphasizing emotion over reason, painted in 19th century Romanticism masterpiece quality',
    color: '#8B008B',
    icon: '⛰️'
  },
  {
    id: 'impressionism',
    category: 'movements',
    name: '인상주의',
    nameEn: 'Impressionism',
    description: '빛과 색채의 순간 포착',
    prompt: 'Beautiful Impressionist painting style, soft feathery brushstrokes capturing fleeting moments of natural sunlight, vibrant luminous colors with purple pink and blue tones, outdoor plein-air atmosphere with dappled light, gentle blurred edges and dissolving forms, visible thick impasto paint texture, atmospheric perspective, painted in 1870s-80s French Impressionism masterpiece quality',
    color: '#A8D5E2',
    icon: '🌅'
  },
  {
    id: 'fauvism',
    category: 'movements',
    name: '야수파',
    nameEn: 'Fauvism',
    description: '대담하고 순수한 색채',
    prompt: 'Vibrant Fauvist painting style, wild bold non-naturalistic colors with intense saturation, simplified decorative forms with strong dark outlines, flat pure color areas without modeling, joyful energetic composition, liberated use of vivid hues expressing pure emotion, painted in 1900s French Fauvism masterpiece quality',
    color: '#FF6347',
    icon: '🦁'
  },
  {
    id: 'expressionism',
    category: 'movements',
    name: '표현주의',
    nameEn: 'Expressionism',
    description: '강렬한 감정과 내면',
    prompt: 'Powerful Expressionist painting style, bold distorted forms with intense psychological emotion, dramatic exaggerated colors expressing inner feelings, thick energetic brushstrokes with visible texture, raw emotional intensity and anxiety, swirling dynamic composition, painted in early 20th century German Expressionism masterpiece quality',
    color: '#DC143C',
    icon: '😱'
  },

  // ========== 5명 거장 ==========
  
  {
    id: 'klimt',
    category: 'masters',
    name: '구스타프 클림트',
    nameEn: 'Gustav Klimt',
    artist: 'Gustav Klimt',
    description: '황금빛 장식의 예술',
    prompt: 'Gustav Klimt painting style, ornate decorative patterns with genuine gold leaf and metallic shimmering elements, Byzantine mosaic influences with intricate tessellated designs, art nouveau elegant flowing curves, symbolic mystical details, luxurious golden surfaces with geometric and organic patterns, sensual flowing forms, painted in Klimt\'s Vienna Secession masterpiece quality',
    color: '#FFD700',
    icon: '✨'
  },
  {
    id: 'picasso',
    category: 'masters',
    name: '파블로 피카소',
    nameEn: 'Pablo Picasso',
    artist: 'Pablo Picasso',
    description: '입체주의의 창시자',
    prompt: 'Pablo Picasso cubist painting style, geometric fragmented forms showing multiple simultaneous viewpoints, angular overlapping planes deconstructing three-dimensional space, muted analytical palette with ochre brown and gray tones, simultaneous multiple perspectives, modernist revolutionary composition, painted in Picasso\'s analytical cubism masterpiece quality',
    color: '#A0826D',
    icon: '🎭'
  },
  {
    id: 'vangogh',
    category: 'masters',
    name: '빈센트 반 고흐',
    nameEn: 'Vincent van Gogh',
    artist: 'Vincent van Gogh',
    description: '소용돌이치는 감정의 붓질',
    prompt: 'Vincent van Gogh painting style, thick swirling impasto brushstrokes with intense visible texture, vibrant emotionally charged colors with bold yellows blues and greens, dynamic spiraling patterns and energetic movement, expressive passionate intensity, visible directional brushwork showing emotional energy, painted in van Gogh\'s post-impressionist masterpiece quality',
    color: '#FFD700',
    icon: '🌟'
  },
  {
    id: 'matisse',
    category: 'masters',
    name: '앙리 마티스',
    nameEn: 'Henri Matisse',
    artist: 'Henri Matisse',
    description: '색채의 마술사',
    prompt: 'Henri Matisse painting style, bold vibrant flat color areas with pure saturated hues, simplified decorative forms with elegant curves, harmonious balanced composition with dance-like rhythm, joyful optimistic use of color, paper cutout-inspired shapes, Mediterranean light and atmosphere, painted in Matisse\'s Fauvist and decorative masterpiece quality',
    color: '#FF1493',
    icon: '💃'
  },
  {
    id: 'munch',
    category: 'masters',
    name: '에드바르 뭉크',
    nameEn: 'Edvard Munch',
    artist: 'Edvard Munch',
    description: '불안과 고독의 표현',
    prompt: 'Edvard Munch expressionist painting style, undulating swirling forms expressing psychological tension and anxiety, dramatic emotional colors with deep reds oranges and dark blues, haunting melancholic atmosphere, wavy distorted lines suggesting inner turmoil, existential isolation and despair, bold simplified shapes with emotional power, painted in Munch\'s Norwegian Expressionism masterpiece quality',
    color: '#8B0000',
    icon: '🌊'
  },

  // ========== 3개 동양화 ==========
  
  {
    id: 'korean',
    category: 'oriental',
    name: '한국 민화',
    nameEn: 'Korean Minhwa',
    description: '소박하고 정감 있는 민중 미술',
    prompt: 'Traditional Korean minhwa folk painting style, vibrant cheerful colors with red blue yellow and green, simple naive charming forms with folk art innocence, auspicious symbolic motifs like tigers flowers magpies and phoenixes, flat decorative composition without Western perspective, bold outlines with spontaneous brushwork, joyful optimistic spirit celebrating everyday life, painted in Joseon dynasty Korean folk art masterpiece quality',
    color: '#C8102E',
    icon: '🐯'
  },
  {
    id: 'chinese',
    category: 'oriental',
    name: '중국 수묵화',
    nameEn: 'Chinese Ink Painting',
    description: '여백과 기운의 미학',
    prompt: 'Traditional Chinese ink wash painting style, delicate masterful brush techniques with varying ink tones from pale to intense black, minimalist composition emphasizing negative white space and emptiness, flowing organic lines capturing vital energy qi and life force, subtle gradations creating atmospheric depth, contemplative scholarly atmosphere, mountains mist bamboo and plum blossoms, painted in Song dynasty Chinese literati painting masterpiece quality',
    color: '#2C2C2C',
    icon: '🖌️'
  },
  {
    id: 'japanese',
    category: 'oriental',
    name: '일본 우키요에',
    nameEn: 'Japanese Ukiyo-e',
    description: '판화의 정교한 아름다움',
    prompt: 'Traditional Japanese ukiyo-e woodblock print style, flat areas of bold vivid colors with precise registration, strong black outlines defining clear forms, decorative patterns and textures showing meticulous craftsmanship, elegant compositions with dramatic diagonal lines, stylized natural elements like waves cherry blossoms Mount Fuji and cranes, refined aesthetic balance, printed in Edo period Japanese ukiyo-e masterpiece quality',
    color: '#DC143C',
    icon: '🗻'
  }
];

// 카테고리별 필터링
export const getStylesByCategory = (category) => {
  return artStyles.filter(style => style.category === category);
};

// 통계
export const styleStats = {
  total: artStyles.length, // 17
  movements: artStyles.filter(s => s.category === 'movements').length, // 9
  masters: artStyles.filter(s => s.category === 'masters').length, // 5
  oriental: artStyles.filter(s => s.category === 'oriental').length // 3
};
