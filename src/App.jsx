import ChatbotIcon from "./components/chatbotIcon";
import ChatForm from "./components/ChatForm";
import ChatMessage from "./components/ChatMessage";
import { useState } from "react";

function App() {
  const [chatHistory, setChatHistory] = useState([]);

  const generateBotResponse = async (history) => {
    const requestBody = {
      contents: history.map(({ role, text }) => ({
        role,
        parts: [{ text }],
      })),
    };

    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    };

    try {
      const response = await fetch(
      `${import.meta.env.VITE_API_URL}?key=${import.meta.env.VITE_API_KEY}`,
      requestOptions
      );
      const data = await response.json();

      if (!response.ok) throw new Error(data.error?.message || "Algo DEU RUIM!");

      const botReply = data.candidates?.[0]?.content?.parts?.[0]?.text || "Não entendi!";

      setChatHistory((prev) => {
        const updated = [...prev];
        const thinkingIndex = updated.findIndex((msg) => msg.text === "Thinking...");
        if (thinkingIndex !== -1) {
          updated[thinkingIndex] = { role: "model", text: botReply };
        } else {
          updated.push({ role: "model", text: botReply });
        }
        return updated;
      });
    } catch (error) {
      console.error("Erro na requisição:", error);
      setChatHistory((prev) => [
        ...prev,
        { role: "model", text: "⚠️ Erro ao buscar resposta do bot." },
      ]);
    }
  };

  return (
    <div className="container">
      <div className="chatbot-popup">
        <div className="chat-header">
          <div className="header-info">
            <ChatbotIcon />
            <h2 className="logo-text">LemuchiBot</h2>
          </div>
        </div>
      </div>

      <div className="chat-body">
        <div className="message bot-message">
          <ChatbotIcon />
          <p className="message-text">
            Olá, sou o <b>LemuchiBot!</b> pergunte algo:
          </p>
        </div>

        {chatHistory.map((chat, index) => (
          <ChatMessage key={index} chat={chat} />
        ))}
      </div>

      <div className="chat-footer">
        <ChatForm
          chatHistory={chatHistory}
          setChatHistory={setChatHistory}
          generateBotResponse={generateBotResponse}
        />
      </div>
    </div>
  );
}

export default App;
