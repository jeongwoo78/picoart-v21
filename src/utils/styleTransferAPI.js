// v21: 순수 화풍 변환 (FLUX Depth ControlNet)

const fileToBase64 = async (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
  });
};

const resizeImage = async (file, maxWidth = 1024) => {
  return new Promise((resolve) => {
    const img = new Image();
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    img.onload = () => {
      let width = img.width;
      let height = img.height;
      
      if (width > maxWidth) {
        height = (height * maxWidth) / width;
        width = maxWidth;
      }
      
      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, 0, 0, width, height);
      
      canvas.toBlob((blob) => {
        resolve(new File([blob], file.name, { type: 'image/jpeg' }));
      }, 'image/jpeg', 0.95);
    };
    
    img.src = URL.createObjectURL(file);
  });
};

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// FLUX Depth ControlNet으로 스타일 변환
export const applyStyleTransfer = async (photoFile, stylePrompt, onProgress) => {
  try {
    const resizedPhoto = await resizeImage(photoFile, 1024);
    const photoBase64 = await fileToBase64(resizedPhoto);
    
    if (onProgress) onProgress('AI 분석 중...');
    
    const createResponse = await fetch('/api/replicate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        image: photoBase64,
        prompt: stylePrompt
      })
    });
    
    if (!createResponse.ok) {
      const errorText = await createResponse.text();
      console.error('Server error:', errorText);
      throw new Error(`Server error: ${createResponse.status}`);
    }
    
    const prediction = await createResponse.json();
    
    if (onProgress) onProgress('예술 작품 생성 중...');
    
    // 결과 polling (FLUX는 약 54초 소요)
    let result = prediction;
    let attempts = 0;
    const maxAttempts = 90;
    
    while (result.status !== 'succeeded' && result.status !== 'failed' && attempts < maxAttempts) {
      await sleep(2000);
      attempts++;
      
      const checkResponse = await fetch(`/api/check-prediction?id=${prediction.id}`);
      
      if (!checkResponse.ok) {
        throw new Error('Failed to check status');
      }
      
      result = await checkResponse.json();
      
      if (onProgress) {
        const progress = Math.min(95, 10 + (attempts * 1.0));
        onProgress(`변환 중... ${Math.floor(progress)}%`);
      }
    }
    
    if (result.status === 'failed') {
      throw new Error('Style transfer failed');
    }
    
    if (result.status !== 'succeeded') {
      throw new Error('Processing timeout');
    }
    
    const resultUrl = Array.isArray(result.output) ? result.output[0] : result.output;
    
    if (!resultUrl) {
      throw new Error('No result image');
    }
    
    // 이미지 다운로드
    const imageResponse = await fetch(resultUrl);
    const blob = await imageResponse.blob();
    const localUrl = URL.createObjectURL(blob);
    
    return {
      success: true,
      resultUrl: localUrl,
      blob,
      remoteUrl: resultUrl
    };
    
  } catch (error) {
    console.error('Style transfer error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Mock
export const mockStyleTransfer = async (photoFile, onProgress) => {
  return new Promise((resolve) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      if (onProgress) onProgress(`처리 중... ${progress}%`);
      
      if (progress >= 100) {
        clearInterval(interval);
        const url = URL.createObjectURL(photoFile);
        resolve({
          success: true,
          resultUrl: url,
          blob: photoFile,
          isMock: true
        });
      }
    }, 200);
  });
};

// Main
export const processStyleTransfer = async (photoFile, stylePrompt, apiKey, onProgress) => {
  const result = await applyStyleTransfer(photoFile, stylePrompt, onProgress);
  
  if (!result.success) {
    console.warn('API failed, using mock version');
    return mockStyleTransfer(photoFile, onProgress);
  }
  
  return result;
};
