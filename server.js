// server.js (Node.js + Express)
const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// 替换成你的豆包API密钥（从字节开发者平台获取）
const DOUBAO_API_KEY = 'acca1b5a-c8dc-4ba3-b4fb-a828ef1d3a80
const DOUBAO_API_URL = 'https://www.doubao.com/api/v1/chat/completions';

// 核心接口：转发消息到豆包AI
app.post('/api/doubao-chat', async (req, res) => {
  try {
    const { message, rules } = req.body;

    // 构造豆包AI的请求参数
    const prompt = `
      你是JadeBless北极玉饰品店的专属客服，严格遵守以下规则：
      ${rules.join('\n')}
      客户问题：${message}
      请用专业、温和、带一点点古风的风格回复，回复要详细、有逻辑、不呆板。
    `;

    // 调用豆包API
    const response = await axios.post(
      DOUBAO_API_URL,
      {
        model: 'doubao-pro',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.8, // 控制回复的灵活度（0-1，越高越灵活）
        max_tokens: 500
      },
      {
        headers: {
          'Authorization': `Bearer ${DOUBAO_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    // 返回豆包的回复
    const reply = response.data.choices[0].message.content;
    res.json({ reply });
  } catch (error) {
    console.error('Doubao API error:', error);
    res.status(500).json({ reply: '抱歉，暂时无法解答您的问题，请稍后再试～' });
  }
});

// 启动服务
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
