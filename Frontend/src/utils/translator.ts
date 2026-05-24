
/**
 * Utility for automatic translation using MyMemory API (Free usage)
 */

export const translateText = async (text: string, from: string, to: string): Promise<string> => {
  if (!text || text.trim() === '') return '';
  
  try {
    const response = await fetch('http://127.0.0.1:3005/api/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, from, to })
    });
    
    const data = await response.json();
    
    if (data && data.translatedText) {
      return data.translatedText;
    }
    
    return text; // Fallback to original text if translation fails
  } catch (error) {
    console.error('Translation error:', error);
    return text;
  }
};

/**
 * Translates a multilang object (Record<Language, string>) from a source language to all others
 */
export const translateObject = async (
  obj: Record<string, string>, 
  sourceLang: string, 
  targetLangs: string[]
): Promise<Record<string, string>> => {
  const result = { ...obj };
  const sourceText = obj[sourceLang];
  
  if (!sourceText) return result;
  
  for (const lang of targetLangs) {
    if (lang !== sourceLang && (!result[lang] || result[lang].trim() === '')) {
      result[lang] = await translateText(sourceText, sourceLang, lang);
    }
  }
  
  return result;
};
