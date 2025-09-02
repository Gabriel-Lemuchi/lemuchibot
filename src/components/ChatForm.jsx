import { useRef } from "react";

const ChatForm = ({ chatHistory, setChatHistory, generateBotResponse }) => {
  const inputRef = useRef();

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const userMessage = inputRef.current.value.trim();
    if (!userMessage) return;
    inputRef.current.value = "";

    // Adiciona mensagem do usuário
    setChatHistory((history) => [...history, { role: "user", text: userMessage }]);

    // Mostra "Thinking..."
    setChatHistory((history) => [...history, { role: "model", text: "Thinking..." }]);

    // Chama API
    generateBotResponse([...chatHistory, { role: "user", text: userMessage }]);
  };

  return (
    <form className="chat-form" onSubmit={handleFormSubmit}>
      <input
        ref={inputRef}
        type="text"
        placeholder="Digite sua mensagem..."
        className="message-input"
        required
      />
      <button><img src="send.png" width={25}/></button>
    </form>
  );
};

export default ChatForm;
