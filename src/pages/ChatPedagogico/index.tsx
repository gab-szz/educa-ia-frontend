import React, { useState, useRef, useEffect } from "react";
import { Card, Input, Button, Typography, Space, Spin, Avatar } from "antd";
import {
  SendOutlined,
  RobotOutlined,
  UserOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { aiService } from "@/services";

const { Text, Paragraph } = Typography;
const { TextArea } = Input;

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export const ChatPedagogico: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Olá! Sou a assistente pedagógica do Educa.IA. 🎓\n\nPosso ajudar com:\n- Dúvidas sobre o Currículo da Cidade\n- Sugestões de atividades\n- Orientações sobre relatórios pedagógicos\n- Análise de documentos da BNCC\n\nComo posso te ajudar hoje?",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    const text = inputValue.trim();
    if (!text || loading) return;

    const userMessage: ChatMessage = {
      role: "user",
      content: text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    try {
      setLoading(true);
      const response = await aiService.chat({ message: text });

      const assistantMessage: ChatMessage = {
        role: "assistant",
        content: response.response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Erro no chat:", error);
      const errorMessage: ChatMessage = {
        role: "assistant",
        content:
          "Desculpe, ocorreu um erro ao processar sua mensagem. Tente novamente.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        role: "assistant",
        content: "Chat reiniciado! Como posso te ajudar?",
        timestamp: new Date(),
      },
    ]);
  };

  return (
    <div
      style={{
        maxWidth: 900,
        margin: "0 auto",
        height: "calc(100vh - 64px - 48px)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <div>
          <h1 style={{ fontSize: 28, fontWeight: "bold", margin: 0 }}>
            🤖 Assistente Pedagógica
          </h1>
          <Text type="secondary">
            Chat com IA para dúvidas pedagógicas, sugestões e orientações
          </Text>
        </div>
        <Button icon={<DeleteOutlined />} onClick={handleClearChat}>
          Limpar Chat
        </Button>
      </div>

      {/* Messages */}
      <Card
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
        styles={{
          body: {
            flex: 1,
            overflowY: "auto",
            padding: 24,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          },
        }}
      >
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              gap: 12,
              alignItems: "flex-start",
              flexDirection: msg.role === "user" ? "row-reverse" : "row",
            }}
          >
            <Avatar
              icon={
                msg.role === "assistant" ? <RobotOutlined /> : <UserOutlined />
              }
              style={{
                backgroundColor:
                  msg.role === "assistant" ? "#52c41a" : "#1677ff",
                flexShrink: 0,
              }}
            />
            <div
              style={{
                maxWidth: "70%",
                background: msg.role === "user" ? "#1677ff" : "#f5f5f5",
                color: msg.role === "user" ? "#fff" : "#333",
                borderRadius: 12,
                padding: "12px 16px",
                borderTopRightRadius: msg.role === "user" ? 2 : 12,
                borderTopLeftRadius: msg.role === "assistant" ? 2 : 12,
              }}
            >
              <Paragraph
                style={{
                  margin: 0,
                  color: msg.role === "user" ? "#fff" : "#333",
                  whiteSpace: "pre-wrap",
                  fontSize: 14,
                  lineHeight: 1.6,
                }}
              >
                {msg.content}
              </Paragraph>
              <Text
                style={{
                  fontSize: 10,
                  color: msg.role === "user" ? "rgba(255,255,255,0.6)" : "#999",
                  display: "block",
                  marginTop: 4,
                }}
              >
                {msg.timestamp.toLocaleTimeString("pt-BR", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Text>
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
            <Avatar
              icon={<RobotOutlined />}
              style={{ backgroundColor: "#52c41a", flexShrink: 0 }}
            />
            <div
              style={{
                background: "#f5f5f5",
                borderRadius: 12,
                borderTopLeftRadius: 2,
                padding: "12px 16px",
              }}
            >
              <Space>
                <Spin size="small" />
                <Text type="secondary">Pensando...</Text>
              </Space>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </Card>

      {/* Input */}
      <div
        style={{
          marginTop: 16,
          display: "flex",
          gap: 12,
        }}
      >
        <TextArea
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Digite sua dúvida pedagógica... (Enter para enviar, Shift+Enter para nova linha)"
          autoSize={{ minRows: 1, maxRows: 4 }}
          style={{ fontSize: 15 }}
          disabled={loading}
        />
        <Button
          type="primary"
          icon={<SendOutlined />}
          onClick={handleSend}
          loading={loading}
          size="large"
          style={{
            height: "auto",
            minHeight: 40,
            background: "linear-gradient(135deg, #52c41a 0%, #73d13d 100%)",
            borderColor: "#52c41a",
          }}
        >
          Enviar
        </Button>
      </div>
    </div>
  );
};
