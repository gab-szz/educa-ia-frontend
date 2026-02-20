import React from "react";
import { Badge, Avatar, Select } from "antd";
import { UserOutlined, BellOutlined, TeamOutlined } from "@ant-design/icons";
import { useApp } from "@/contexts/AppContext";

export const Header: React.FC = () => {
  const { selectedClass, setSelectedClass, classes, loadingClasses } = useApp();

  return (
    <div
      style={{
        background: "#fff",
        padding: "0 24px",
        height: 64,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid #f0f0f0",
        position: "sticky",
        top: 0,
        zIndex: 10,
        lineHeight: "normal",
      }}
    >
      {/* Turma */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          background: "#f5f5f5",
          padding: "8px 14px",
          borderRadius: 8,
          border: "1px solid #e0e0e0",
        }}
      >
        <TeamOutlined style={{ color: "#666", fontSize: 16 }} />
        <div style={{ lineHeight: "normal" }}>
          <div
            style={{
              fontSize: 10,
              fontWeight: 700,
              color: "#999",
              textTransform: "uppercase",
              marginBottom: 2,
            }}
          >
            Turma Selecionada
          </div>
          <Select
            value={selectedClass?.id}
            onChange={(classId) => {
              const classData = classes.find((c) => c.id === classId);
              setSelectedClass(classData || null);
            }}
            loading={loadingClasses}
            style={{ width: 200, fontSize: 14 }}
            size="small"
            options={classes.map((c) => ({
              value: c.id,
              label: c.name,
            }))}
            placeholder="Selecione uma turma"
          />
        </div>
      </div>

      {/* Direita */}
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ textAlign: "right", lineHeight: "normal" }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#333" }}>
            Prof. Gustavo Oliveira
          </div>
          <div style={{ fontSize: 12, color: "#999" }}>
            Educa.ia - Acesso Professor
          </div>
        </div>
        <Badge dot>
          <BellOutlined
            style={{ fontSize: 20, color: "#999", cursor: "pointer" }}
          />
        </Badge>
        <Avatar
          style={{ backgroundColor: "#1677ff" }}
          icon={<UserOutlined />}
        />
      </div>
    </div>
  );
};
