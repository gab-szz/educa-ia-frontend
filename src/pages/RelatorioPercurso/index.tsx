import React, { useState } from "react";
import {
  Card,
  Button,
  DatePicker,
  Input,
  Space,
  Typography,
  message,
  Spin,
} from "antd";
import {
  ThunderboltOutlined,
  CopyOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import { useApp } from "@/contexts/AppContext";
import { aiService } from "@/services";

const { Title, Paragraph, Text } = Typography;
const { RangePicker } = DatePicker;
const { TextArea } = Input;

export const RelatorioPercurso: React.FC = () => {
  const { selectedClass } = useApp();
  const [dateRange, setDateRange] = useState<
    [dayjs.Dayjs | null, dayjs.Dayjs | null] | null
  >(null);
  const [reportText, setReportText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!dateRange || !dateRange[0] || !dateRange[1]) {
      message.warning("Selecione o período do relatório");
      return;
    }

    const startDate = dateRange[0].format("YYYY-MM-DD");
    const endDate = dateRange[1].format("YYYY-MM-DD");

    try {
      setLoading(true);
      const response = await aiService.generateReportsRange(
        startDate,
        endDate,
        selectedClass?.id,
      );
      setReportText(response.generatedText);
      message.success("Relatório de percurso gerado com sucesso!");
    } catch (error) {
      console.error("Erro ao gerar relatório:", error);
      message.error("Erro ao gerar relatório de percurso");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(reportText);
    message.success("Relatório copiado para a área de transferência!");
  };

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto" }}>
      <div style={{ marginBottom: 24 }}>
        <Title level={2} style={{ margin: 0 }}>
          ✅ Relatório de Percurso
        </Title>
        <Paragraph type="secondary">
          Gere um relatório compilado com base em todos os diários de bordo de
          um período. Ideal para relatórios bimestrais, trimestrais ou
          semestrais.
        </Paragraph>
      </div>

      {/* Configuração */}
      <Card
        title={
          <Space>
            <FileTextOutlined />
            Configurar Período
          </Space>
        }
        style={{ marginBottom: 24 }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <Text strong style={{ display: "block", marginBottom: 8 }}>
              Período do Relatório
            </Text>
            <RangePicker
              size="large"
              format="DD/MM/YYYY"
              placeholder={["Data Início", "Data Fim"]}
              value={dateRange}
              onChange={(dates) => setDateRange(dates)}
              style={{ width: "100%" }}
            />
          </div>

          <div>
            <Text type="secondary">
              Turma selecionada:{" "}
              <Text strong>
                {selectedClass
                  ? `${selectedClass.name} (${selectedClass.period})`
                  : "Nenhuma turma selecionada"}
              </Text>
            </Text>
          </div>

          <Button
            type="primary"
            size="large"
            icon={<ThunderboltOutlined />}
            onClick={handleGenerate}
            loading={loading}
            style={{
              alignSelf: "flex-start",
              background: "linear-gradient(135deg, #1677ff 0%, #5b8ff9 100%)",
            }}
          >
            {loading
              ? "Gerando Relatório de Percurso..."
              : "Gerar Relatório com IA"}
          </Button>
        </div>
      </Card>

      {/* Resultado */}
      {loading && (
        <Card style={{ textAlign: "center", padding: 48 }}>
          <Spin size="large" />
          <Paragraph style={{ marginTop: 16 }}>
            Analisando diários do período e gerando relatório compilado...
          </Paragraph>
          <Text type="secondary">Isso pode levar alguns segundos.</Text>
        </Card>
      )}

      {reportText && !loading && (
        <Card
          title="Relatório de Percurso Gerado"
          extra={
            <Button icon={<CopyOutlined />} onClick={handleCopy}>
              Copiar
            </Button>
          }
          style={{
            border: "1px solid #b7eb8f",
          }}
        >
          <TextArea
            value={reportText}
            onChange={(e) => setReportText(e.target.value)}
            rows={20}
            style={{
              fontSize: 15,
              lineHeight: 1.8,
              background: "#f6ffed",
              border: "1px solid #b7eb8f",
            }}
          />
          <Paragraph type="secondary" style={{ marginTop: 12, fontSize: 12 }}>
            💡 Você pode editar o relatório acima antes de copiar ou salvar.
          </Paragraph>
        </Card>
      )}
    </div>
  );
};
