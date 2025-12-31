const sendMessageToChatGPT = async (message) => {
  const apiKey = 'sk-Fm0mkrlzSYBQbjVx7c44667730784e40A36c38333a045a7c';
  const apiUrl = 'https://api.bianxie.ai/v1/chat/completions';

  const fetchWithTimeout = (url, options, timeout = 10000) => {
    return Promise.race([
      fetch(url, options),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('请求超时')), timeout)
      )
    ]);
  };

  try {
    const response = await fetchWithTimeout(apiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: message }],
      }),
    });

    if (!response.ok) throw new Error('请求失败: ' + response.status);

    const data = await response.json();
    return data.choices?.[0]?.message?.content || '无回复内容';
  } catch (error) {
    console.error('与GPT通信失败:', error);
    return `Error: ${error.message}`;
  }
};

export default sendMessageToChatGPT;
