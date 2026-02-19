import React, { useState, useEffect } from "react";
import {
  Card,
  Tabs,
  Input,
  Button,
  Tag,
  List,
  Radio,
  Space,
  message,
  Spin,
} from "antd";
import {
  SaveOutlined,
  ThunderboltOutlined,
  BookOutlined,
  UserOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import { useApp } from "@/contexts/AppContext";
import { dailyService, aiService } from "@/services";
import type { DailyEntry, DailyAttendance } from "@/types/daily.types";
import { AttendanceStatus, DailyEntryStatus } from "@/types/daily.types";
import { CURRICULO_CIDADE } from "@/types/curriculum.types";

const { TextArea } = Input;

export const DiarioBordo: React.FC = () => {
  const navigate = useNavigate();
  const { selectedClass, currentDate } = useApp();
  const [activeTab, setActiveTab] = useState("1");
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [enriching, setEnriching] = useState(false);
  const [saving, setSaving] = useState(false);

  const [, setDailyEntry] = useState<DailyEntry | null>(null);
  const [planningText, setPlanningText] = useState("");
  const [reportText, setReportText] = useState("");
  const [selectedCurriculum, setSelectedCurriculum] = useState<string[]>([]);
  const [attendance, setAttendance] = useState<DailyAttendance[]>([]);

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedClass, currentDate]);

  const loadData = async () => {
    if (!selectedClass) return;

    try {
      setLoading(true);
      const daily = await dailyService.getDaily(currentDate, selectedClass.id);

      setDailyEntry(daily);
      setPlanningText(daily.planningText || "");
      setReportText(daily.reportText || "");
      setSelectedCurriculum(daily.curriculumTags || []);
      setAttendance(daily.attendance);
    } catch (error) {
      console.error("Erro ao carregar dados:", error);
      message.error("Erro ao carregar diário");
    } finally {
      setLoading(false);
    }
  };

  const handleEnrichPlanning = async () => {
    if (!planningText.trim()) {
      message.warning("Escreva algo no planejamento primeiro");
      return;
    }

    const curriculumContext =
      selectedCurriculum.length > 0
        ? CURRICULO_CIDADE.filter((c) => selectedCurriculum.includes(c.cod))
            .map((c) => `${c.cod} (${c.eixo}): ${c.desc}`)
            .join("\n")
        : "Nenhum objetivo selecionado";

    const prompt = `Você é um assistente pedagógico para professores da Educação Infantil.
Enriqueça o planejamento abaixo, tornando-o mais detalhado, intencional e alinhado aos objetivos do Currículo da Cidade selecionados. Mantenha a ideia central do professor, apenas expanda e melhore.

Objetivos do Currículo selecionados:\n${curriculumContext}\n\nPlanejamento atual:\n"${planningText}"\n\nRetorne apenas o texto do planejamento enriquecido, sem explicações adicionais.`;

    try {
      setEnriching(true);
      const response = await aiService.chat({ message: prompt });
      setPlanningText(response.response);
      message.success("Planejamento enriquecido com sucesso!");
    } catch (error) {
      console.error("Erro ao enriquecer planejamento:", error);
      message.error("Erro ao consultar a IA");
    } finally {
      setEnriching(false);
    }
  };

  const handleGenerateAI = async () => {
    if (!planningText.trim()) {
      message.warning("Preencha o planejamento primeiro");
      return;
    }

    if (selectedCurriculum.length === 0) {
      message.warning("Selecione pelo menos um objetivo do currículo");
      return;
    }

    try {
      setGenerating(true);
      const response = await aiService.generateReport({
        date: currentDate,
        planningText,
        selectedBncc: selectedCurriculum,
        attendance: attendance.map((a) => ({
          name: a.name,
          status: a.status,
        })),
      });

      setReportText(response.generatedText);
      setActiveTab("2");
      message.success("Relatório gerado com sucesso!");
    } catch (error) {
      console.error("Erro ao gerar relatório:", error);
      message.error("Erro ao gerar relatório com IA");
    } finally {
      setGenerating(false);
    }
  };

  const handleSave = async () => {
    if (!selectedClass) return;

    try {
      setSaving(true);
      await dailyService.saveDaily(currentDate, {
        classId: selectedClass.id,
        planningText,
        reportText,
        curriculumTags: selectedCurriculum,
        attendance: attendance.map((a) => ({
          studentId: a.studentId,
          status: a.status,
        })),
        status: reportText
          ? DailyEntryStatus.CONCLUÍDO
          : DailyEntryStatus.RASCUNHO,
      });

      message.success("Diário salvo com sucesso!");
      navigate("/");
    } catch (error) {
      console.error("Erro ao salvar:", error);
      message.error("Erro ao salvar diário");
    } finally {
      setSaving(false);
    }
  };

  const toggleCurriculum = (cod: string) => {
    setSelectedCurriculum((prev) =>
      prev.includes(cod) ? prev.filter((c) => c !== cod) : [...prev, cod],
    );
  };

  const updateAttendance = (studentId: string, status: AttendanceStatus) => {
    setAttendance((prev) =>
      prev.map((a) => (a.studentId === studentId ? { ...a, status } : a)),
    );
  };

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: 100 }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1400, margin: "0 auto" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 24,
        }}
      >
        <div>
          <h1 style={{ fontSize: 28, fontWeight: "bold", margin: 0 }}>
            Diário de Bordo
          </h1>
          <p style={{ color: "#666", margin: 0 }}>
            {dayjs(currentDate).format("DD [de] MMMM [de] YYYY • dddd")}
          </p>
        </div>
        <Space>
          <Button onClick={() => navigate("/")}>Voltar</Button>
          <Button
            type="primary"
            icon={<SaveOutlined />}
            onClick={handleSave}
            loading={saving}
          >
            Salvar Diário
          </Button>
        </Space>
      </div>

      <div style={{ display: "flex", gap: 24 }}>
        {/* Coluna Esquerda */}
        <div
          style={{
            flex: "0 0 350px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {/* Currículo */}
          <Card
            title={
              <Space>
                <BookOutlined />
                Currículo da Cidade
              </Space>
            }
            extra={<a href="#">VER TODOS</a>}
          >
            <p style={{ fontSize: 12, color: "#999", marginBottom: 12 }}>
              Selecione os objetivos trabalhados hoje
            </p>
            <Space direction="vertical" style={{ width: "100%" }}>
              {CURRICULO_CIDADE.map((item) => (
                <Card
                  key={item.cod}
                  size="small"
                  style={{
                    cursor: "pointer",
                    border: selectedCurriculum.includes(item.cod)
                      ? "2px solid #52c41a"
                      : undefined,
                    background: selectedCurriculum.includes(item.cod)
                      ? "#f6ffed"
                      : undefined,
                  }}
                  onClick={() => toggleCurriculum(item.cod)}
                >
                  <Space
                    direction="vertical"
                    size="small"
                    style={{ width: "100%" }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Tag color="blue">{item.cod}</Tag>
                      {selectedCurriculum.includes(item.cod) && (
                        <CheckCircleOutlined style={{ color: "#52c41a" }} />
                      )}
                    </div>
                    <p style={{ fontSize: 12, margin: 0 }}>{item.desc}</p>
                  </Space>
                </Card>
              ))}
            </Space>
          </Card>

          {/* Frequência */}
          <Card
            title={
              <Space>
                <UserOutlined />
                Frequência do Dia
              </Space>
            }
          >
            <List
              size="small"
              dataSource={attendance}
              renderItem={(item) => (
                <List.Item>
                  <div
                    style={{
                      width: "100%",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span style={{ fontSize: 14 }}>{item.name}</span>
                    <Radio.Group
                      size="small"
                      value={item.status}
                      onChange={(e) =>
                        updateAttendance(item.studentId, e.target.value)
                      }
                    >
                      <Radio.Button value={AttendanceStatus.PRESENTE}>
                        P
                      </Radio.Button>
                      <Radio.Button value={AttendanceStatus.AUSENTE}>
                        F
                      </Radio.Button>
                    </Radio.Group>
                  </div>
                </List.Item>
              )}
            />
          </Card>
        </div>

        {/* Coluna Direita */}
        <div style={{ flex: 1 }}>
          <Card>
            <Tabs
              activeKey={activeTab}
              onChange={setActiveTab}
              items={[
                {
                  key: "1",
                  label: "1. Planejamento (Manhã)",
                  children: (
                    <div>
                      <div style={{ marginBottom: 16 }}>
                        <h3
                          style={{
                            fontSize: 12,
                            fontWeight: "bold",
                            textTransform: "uppercase",
                            color: "#666",
                          }}
                        >
                          Intencionalidade Educativa
                        </h3>
                        <p style={{ fontSize: 14, color: "#999" }}>
                          Descreva o que você pretende realizar hoje
                        </p>
                      </div>
                      <TextArea
                        rows={12}
                        value={planningText}
                        onChange={(e) => setPlanningText(e.target.value)}
                        placeholder="Ex: Hoje pretendo fazer uma roda de leitura sobre diversidade, seguida de uma atividade de pintura coletiva..."
                        style={{ fontSize: 16 }}
                      />
                      <div
                        style={{
                          marginTop: 24,
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <Button
                          size="large"
                          icon={<ThunderboltOutlined />}
                          onClick={handleEnrichPlanning}
                          loading={enriching}
                          style={{
                            borderColor: "#722ed1",
                            color: "#722ed1",
                          }}
                        >
                          {enriching
                            ? "Enriquecendo..."
                            : "Enriquecer Planejamento com IA"}
                        </Button>
                        <Button
                          type="primary"
                          size="large"
                          icon={<ThunderboltOutlined />}
                          onClick={handleGenerateAI}
                          loading={generating}
                          style={{
                            background:
                              "linear-gradient(135deg, #1677ff 0%, #5b8ff9 100%)",
                          }}
                        >
                          {generating
                            ? "Gerando Relatório..."
                            : "Gerar Relatório com IA"}
                        </Button>
                      </div>
                    </div>
                  ),
                },
                {
                  key: "2",
                  label: "2. Relatório Reflexivo",
                  children: (
                    <div>
                      <div
                        style={{
                          marginBottom: 16,
                          display: "flex",
                          justifyContent: "space-between",
                        }}
                      >
                        <div>
                          <h3
                            style={{
                              fontSize: 12,
                              fontWeight: "bold",
                              textTransform: "uppercase",
                              color: "#52c41a",
                            }}
                          >
                            Relatório Gerado por IA
                          </h3>
                          <p style={{ fontSize: 14, color: "#999" }}>
                            Edite e complemente conforme necessário
                          </p>
                        </div>
                        <Space>
                          <Button
                            size="small"
                            onClick={() =>
                              navigator.clipboard.writeText(reportText)
                            }
                          >
                            Copiar
                          </Button>
                          <Button size="small" onClick={handleGenerateAI}>
                            Refazer
                          </Button>
                        </Space>
                      </div>
                      <TextArea
                        rows={16}
                        value={reportText}
                        onChange={(e) => setReportText(e.target.value)}
                        style={{
                          fontSize: 15,
                          background: "#f6ffed",
                          border: "1px solid #b7eb8f",
                        }}
                      />
                    </div>
                  ),
                },
              ]}
            />
          </Card>
        </div>
      </div>
    </div>
  );
};
