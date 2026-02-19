import React from "react";
import { Layout, Menu, Progress, Typography } from "antd";
import {
  CalendarOutlined,
  FileTextOutlined,
  BookOutlined,
  UserOutlined,
  CheckCircleOutlined,
  RobotOutlined,
  DatabaseOutlined,
  MessageOutlined,
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";

const { Sider } = Layout;
const { Text } = Typography;

export const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      key: "/",
      icon: <CalendarOutlined />,
      label: "Painel Geral",
    },
    {
      key: "/diario",
      icon: <BookOutlined />,
      label: "Diário de Bordo",
    },
    {
      key: "/documentos",
      icon: <DatabaseOutlined />,
      label: "Docs de Referência",
    },
    {
      key: "/chat",
      icon: <MessageOutlined />,
      label: "Chat Pedagógico",
    },
    {
      key: "/carta-intencao",
      icon: <FileTextOutlined />,
      label: "Carta de Intenção",
    },
    {
      key: "/acompanhamento",
      icon: <UserOutlined />,
      label: "Acomp. Individual",
    },
    {
      key: "/relatorio-percurso",
      icon: <CheckCircleOutlined />,
      label: "Relatório Percurso",
    },
  ];

  return (
    <Sider
      width={240}
      style={{
        background: "#001529",
        height: "100vh",
        position: "fixed",
        left: 0,
        top: 0,
        overflow: "auto",
      }}
    >
      <div style={{ padding: "24px 16px" }}>
        <div
          style={{
            color: "#fff",
            fontSize: 20,
            fontWeight: "bold",
            marginBottom: 32,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <RobotOutlined style={{ color: "#52c41a" }} />
          Educa. <span style={{ color: "#52c41a", fontWeight: 300 }}>IA</span>
        </div>

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
        />
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          padding: 24,
          borderTop: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,0.05)",
            borderRadius: 8,
            padding: 16,
          }}
        >
          <Text
            style={{
              color: "#999",
              fontSize: 10,
              fontWeight: "bold",
              textTransform: "uppercase",
              display: "block",
              marginBottom: 8,
            }}
          >
            Status do Semestre
          </Text>
          <Progress
            percent={45}
            strokeColor="#52c41a"
            size="small"
            showInfo={false}
          />
          <Text style={{ color: "#52c41a", fontSize: 12 }}>45% Concluído</Text>
        </div>
      </div>
    </Sider>
  );
};
