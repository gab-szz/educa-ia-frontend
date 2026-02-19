import React, { useState, useEffect, useCallback } from "react";
import {
  Card,
  Button,
  Upload,
  Input,
  Select,
  Table,
  Tag,
  Space,
  message,
  Spin,
  Modal,
  Typography,
  Empty,
  Popconfirm,
  Progress,
  Tooltip,
  Row,
  Col,
  Statistic,
} from "antd";
import {
  UploadOutlined,
  DeleteOutlined,
  FileTextOutlined,
  CloudUploadOutlined,
  DatabaseOutlined,
  CheckCircleOutlined,
  InfoCircleOutlined,
} from "@ant-design/icons";
import type { UploadFile } from "antd";
import dayjs from "dayjs";
import { pdfService } from "@/services";
import type { PdfReferenceResponse } from "@/types/pdf.types";

const { Title, Paragraph, Text } = Typography;

const DOCUMENT_TYPES = [
  { value: "BNCC", label: "BNCC - Base Nacional Comum Curricular" },
  { value: "CURRICULO_CIDADE", label: "Currículo da Cidade" },
  { value: "SECRETARIA", label: "Documento da Secretaria de Educação" },
  { value: "OUTRO", label: "Outro documento pedagógico" },
];

const GRADE_OPTIONS = [
  { value: "0-3 anos", label: "Berçário / Mini Grupo (0-3 anos)" },
  { value: "3-5 anos", label: "Infantil I e II (3-5 anos)" },
  { value: "4-5 anos", label: "Infantil II (4-5 anos)" },
  { value: "6-10 anos", label: "Ensino Fundamental I (6-10 anos)" },
  { value: "geral", label: "Geral / Todas as faixas" },
];

export const DocumentosReferencia: React.FC = () => {
  const [documents, setDocuments] = useState<PdfReferenceResponse[]>([]);
  const [totalContextLength, setTotalContextLength] = useState(0);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  // Form states
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [description, setDescription] = useState("");
  const [documentType, setDocumentType] = useState<string>("");
  const [grade, setGrade] = useState<string>("");

  const loadDocuments = useCallback(async () => {
    try {
      setLoading(true);
      const response = await pdfService.listReferencePdfs();
      setDocuments(response.documents);
      setTotalContextLength(response.totalContextLength);
    } catch (error) {
      console.error("Erro ao carregar documentos:", error);
      message.error("Erro ao carregar documentos de referência");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDocuments();
  }, [loadDocuments]);

  const handleUpload = async () => {
    if (fileList.length === 0) {
      message.warning("Selecione um arquivo PDF");
      return;
    }
    if (!description.trim()) {
      message.warning("Preencha a descrição do documento");
      return;
    }
    if (!documentType) {
      message.warning("Selecione o tipo de documento");
      return;
    }

    const file = fileList[0].originFileObj as File;

    try {
      setUploading(true);
      console.log("Enviando documento com os seguintes dados:", {
        fileName: file.name,
        description: description.trim(),
        documentType,
        grade: grade || undefined,
      });
      await pdfService.savePdfAsReference({
        pdf: file,
        description: description.trim(),
        documentType,
        grade: grade || undefined,
      });

      message.success("Documento salvo como referência com sucesso!");
      setModalOpen(false);
      resetForm();
      loadDocuments();
    } catch (error) {
      console.error("Erro ao salvar documento:", error);
      message.error("Erro ao enviar documento");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await pdfService.deleteReferencePdf(id);
      message.success("Documento arquivado com sucesso");
      loadDocuments();
    } catch (error) {
      console.error("Erro ao arquivar documento:", error);
      message.error("Erro ao arquivar documento");
    }
  };

  const resetForm = () => {
    setFileList([]);
    setDescription("");
    setDocumentType("");
    setGrade("");
  };

  const getDocumentTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      BNCC: "blue",
      CURRICULO_CIDADE: "green",
      SECRETARIA: "orange",
      OUTRO: "default",
    };
    return colors[type] || "default";
  };

  const getDocumentTypeLabel = (type: string) => {
    const found = DOCUMENT_TYPES.find((d) => d.value === type);
    return found ? found.label : type;
  };

  const columns = [
    {
      title: "Documento",
      dataIndex: "fileName",
      key: "fileName",
      render: (text: string, record: PdfReferenceResponse) => (
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <FileTextOutlined style={{ color: "#ff4d4f", fontSize: 20 }} />
            <div>
              <Text strong>{record.description}</Text>
              <br />
              <Text type="secondary" style={{ fontSize: 12 }}>
                {text}
              </Text>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Tipo",
      dataIndex: "documentType",
      key: "documentType",
      width: 220,
      render: (type: string) => (
        <Tag color={getDocumentTypeColor(type)}>
          {getDocumentTypeLabel(type)}
        </Tag>
      ),
    },
    {
      title: "Faixa Etária",
      dataIndex: "grade",
      key: "grade",
      width: 160,
      render: (grade: string) =>
        grade ? <Tag>{grade}</Tag> : <Text type="secondary">—</Text>,
    },
    {
      title: "Status",
      dataIndex: "isActive",
      key: "isActive",
      width: 100,
      render: (isActive: boolean) =>
        isActive ? (
          <Tag color="success" icon={<CheckCircleOutlined />}>
            Ativo
          </Tag>
        ) : (
          <Tag color="default">Inativo</Tag>
        ),
    },
    {
      title: "Data",
      dataIndex: "createdAt",
      key: "createdAt",
      width: 140,
      render: (date: string) => dayjs(date).format("DD/MM/YYYY"),
    },
    {
      title: "Ações",
      key: "actions",
      width: 80,
      render: (_: unknown, record: PdfReferenceResponse) => (
        <Popconfirm
          title="Arquivar documento?"
          description="O documento será removido do contexto da IA."
          onConfirm={() => handleDelete(record.id)}
          okText="Sim, arquivar"
          cancelText="Cancelar"
        >
          <Button type="text" danger icon={<DeleteOutlined />} size="small" />
        </Popconfirm>
      ),
    },
  ];

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: 100 }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1400, margin: "0 auto" }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 24,
        }}
      >
        <div>
          <Title level={2} style={{ margin: 0 }}>
            📚 Documentos de Referência
          </Title>
          <Paragraph type="secondary" style={{ margin: 0, maxWidth: 600 }}>
            Anexe documentos pedagógicos (BNCC, Currículo da Cidade, documentos
            da Secretaria) para que a IA use como base na geração de
            planejamentos e relatórios.
          </Paragraph>
        </div>
        <Button
          type="primary"
          size="large"
          icon={<CloudUploadOutlined />}
          onClick={() => setModalOpen(true)}
        >
          Enviar Documento
        </Button>
      </div>

      {/* Stats */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="Documentos Ativos"
              value={documents.filter((d) => d.isActive).length}
              prefix={<DatabaseOutlined />}
              valueStyle={{ color: "#1677ff" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="Contexto Total"
              value={totalContextLength}
              suffix="caracteres"
              prefix={<FileTextOutlined />}
              valueStyle={{ color: "#52c41a" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <div style={{ marginBottom: 8 }}>
              <Text type="secondary">Capacidade de Contexto</Text>
            </div>
            <Progress
              percent={Math.min(
                Math.round((totalContextLength / 100000) * 100),
                100,
              )}
              strokeColor={{
                "0%": "#52c41a",
                "80%": "#faad14",
                "100%": "#ff4d4f",
              }}
            />
            <Text type="secondary" style={{ fontSize: 12 }}>
              {totalContextLength.toLocaleString("pt-BR")} / 100.000 caracteres
            </Text>
          </Card>
        </Col>
      </Row>

      {/* Info Card */}
      <Card
        style={{
          marginBottom: 24,
          background: "#e6f4ff",
          border: "1px solid #91caff",
        }}
      >
        <Space align="start">
          <InfoCircleOutlined
            style={{ color: "#1677ff", fontSize: 20, marginTop: 2 }}
          />
          <div>
            <Text strong>Como funciona?</Text>
            <Paragraph style={{ margin: 0, color: "#666" }}>
              Os documentos enviados aqui são usados como contexto em{" "}
              <Text strong>todos os endpoints de IA</Text>: geração de
              relatórios, enriquecimento de planejamentos e chat pedagógico. Ao
              anexar o Currículo da Cidade ou a BNCC, a IA terá acesso ao
              conteúdo completo e poderá gerar textos mais alinhados e
              fundamentados.
            </Paragraph>
          </div>
        </Space>
      </Card>

      {/* Table */}
      <Card title="Documentos Anexados">
        {documents.length === 0 ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={
              <span>
                Nenhum documento de referência enviado.
                <br />
                <Text type="secondary">
                  Envie o Currículo da Cidade ou a BNCC para enriquecer a IA.
                </Text>
              </span>
            }
          >
            <Button type="primary" onClick={() => setModalOpen(true)}>
              Enviar Primeiro Documento
            </Button>
          </Empty>
        ) : (
          <Table
            columns={columns}
            dataSource={documents}
            rowKey="id"
            pagination={false}
            size="middle"
          />
        )}
      </Card>

      {/* Upload Modal */}
      <Modal
        title={
          <Space>
            <CloudUploadOutlined />
            Enviar Documento de Referência
          </Space>
        }
        open={modalOpen}
        onCancel={() => {
          setModalOpen(false);
          resetForm();
        }}
        onOk={handleUpload}
        confirmLoading={uploading}
        okText="Enviar e Salvar"
        cancelText="Cancelar"
        width={600}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            marginTop: 16,
          }}
        >
          <div>
            <Text strong style={{ display: "block", marginBottom: 8 }}>
              Arquivo PDF *
            </Text>
            <Upload
              accept=".pdf"
              maxCount={1}
              fileList={fileList}
              onChange={({ fileList }) => setFileList(fileList)}
              beforeUpload={() => false}
            >
              <Button icon={<UploadOutlined />}>Selecionar PDF</Button>
            </Upload>
          </div>

          <div>
            <Text strong style={{ display: "block", marginBottom: 8 }}>
              Descrição *
            </Text>
            <Input
              placeholder="Ex: Currículo da Cidade - Educação Infantil 2024"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div>
            <Text strong style={{ display: "block", marginBottom: 8 }}>
              Tipo de Documento *
            </Text>
            <Select
              placeholder="Selecione o tipo"
              value={documentType || undefined}
              onChange={setDocumentType}
              options={DOCUMENT_TYPES}
              style={{ width: "100%" }}
            />
          </div>

          <div>
            <Text strong style={{ display: "block", marginBottom: 8 }}>
              Faixa Etária{" "}
              <Tooltip title="Opcional - ajuda a IA a contextualizar melhor">
                <InfoCircleOutlined style={{ color: "#999" }} />
              </Tooltip>
            </Text>
            <Select
              placeholder="Selecione a faixa etária (opcional)"
              value={grade || undefined}
              onChange={setGrade}
              options={GRADE_OPTIONS}
              style={{ width: "100%" }}
              allowClear
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};
