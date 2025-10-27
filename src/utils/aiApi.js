// AI API utilities - Replace with actual API implementations

export const openAIConfig = {
  apiKey: process.env.REACT_APP_OPENAI_API_KEY || 'your-openai-api-key',
  baseURL: 'https://api.openai.com/v1'
};

export const geminiConfig = {
  apiKey: process.env.REACT_APP_GEMINI_API_KEY || 'your-gemini-api-key',
  baseURL: 'https://generativelanguage.googleapis.com/v1beta'
};

export const weatherConfig = {
  apiKey: process.env.REACT_APP_WEATHER_API_KEY || 'your-weather-api-key',
  baseURL: 'https://api.openweathermap.org/data/2.5'
};

// OpenAI API call example
export async function callOpenAI(prompt, context = '') {
  try {
    const response = await fetch(`${openAIConfig.baseURL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${openAIConfig.apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: `You are a productivity assistant. Context: ${context}` },
          { role: 'user', content: prompt }
        ],
        max_tokens: 150,
        temperature: 0.7
      })
    });

    if (!response.ok) throw new Error('API call failed');
    
    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('OpenAI API Error:', error);
    return 'Sorry, I encountered an error. Please try again.';
  }
}

// Gemini API call example
export async function callGemini(prompt, context = '') {
  try {
    const response = await fetch(`${geminiConfig.baseURL}/models/gemini-pro:generateContent?key=${geminiConfig.apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `Context: ${context}\n\nUser: ${prompt}`
          }]
        }]
      })
    });

    if (!response.ok) throw new Error('API call failed');
    
    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error('Gemini API Error:', error);
    return 'Sorry, I encountered an error. Please try again.';
  }
}

// Weather API call
export async function getWeather(city = 'London') {
  try {
    const response = await fetch(
      `${weatherConfig.baseURL}/weather?q=${city}&appid=${weatherConfig.apiKey}&units=metric`
    );

    if (!response.ok) throw new Error('Weather API call failed');
    
    const data = await response.json();
    return {
      location: data.name,
      temperature: Math.round(data.main.temp),
      condition: data.weather[0].main.toLowerCase(),
      humidity: data.main.humidity,
      description: data.weather[0].description
    };
  } catch (error) {
    console.error('Weather API Error:', error);
    // Return mock data as fallback
    return {
      location: 'Demo City',
      temperature: 22,
      condition: 'sunny',
      humidity: 65,
      description: 'clear sky'
    };
  }
}