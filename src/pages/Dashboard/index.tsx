import React, { useEffect, useState, useRef } from "react";
import { Row, Col, Card, Statistic, Calendar, Badge, Spin } from "antd";
import {
  FileTextOutlined,
  CheckCircleOutlined,
  BookOutlined,
  UserOutlined,
} from "@ant-design/icons";
import type { Dayjs } from "dayjs";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";
import { dashboardService, calendarService } from "@/services";
import { useApp } from "@/contexts/AppContext";
import type { DashboardStats } from "@/types/dashboard.types";
import type { CalendarDay } from "@/types/calendar.types";
import { DailyEntryStatus } from "@/types/daily.types";

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { selectedClass, setCurrentDate } = useApp();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [calendarData, setCalendarData] = useState<CalendarDay[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentMonth, setCurrentMonth] = useState(dayjs().format("YYYY-MM"));
  const [calendarValue, setCalendarValue] = useState<Dayjs>(dayjs());
  const isPanelChangingRef = useRef(false);

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedClass]);

  const loadData = async (month?: string) => {
    try {
      setLoading(true);
      const monthToLoad = month || currentMonth;
      const [statsData, calendarResponse] = await Promise.all([
        dashboardService.getStats(),
        calendarService.getCalendar(monthToLoad, selectedClass?.id),
      ]);
      setStats(statsData);
      setCalendarData(calendarResponse.days);
    } catch (error) {
      console.error("Erro ao carregar dados:", error);
    } finally {
      setLoading(false);
    }
  };

  const dateCellRender = (value: Dayjs) => {
    const dateStr = value.format("YYYY-MM-DD");
    const dayData = calendarData.find((d) => d.date === dateStr);

    if (!dayData) return null;

    const statusConfig = {
      [DailyEntryStatus.CONCLUÍDO]: { color: "success", text: "Relatório OK" },
      [DailyEntryStatus.RASCUNHO]: {
        color: "processing",
        text: "Em andamento",
      },
      [DailyEntryStatus.VAZIO]: { color: "default", text: "Planejar" },
    };

    const config = statusConfig[dayData.status];

    return (
      <Badge
        status={config.color as "success" | "processing" | "default"}
        text={config.text}
      />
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
      <h1 style={{ fontSize: 28, fontWeight: "bold", marginBottom: 8 }}>
        {dayjs(currentMonth).format("MMMM YYYY")}
      </h1>
      <p style={{ color: "#666", marginBottom: 32 }}>Visão Geral do Semestre</p>

      <Row gutter={[16, 16]} style={{ marginBottom: 32 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Relatórios Enviados"
              value={stats?.totalReportsThisMonth || 0}
              suffix="/ 20"
              prefix={<FileTextOutlined />}
              valueStyle={{ color: "#1677ff" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Objetivos Alcançados"
              value={stats?.bnccObjectivesCovered || 0}
              suffix="%"
              prefix={<BookOutlined />}
              valueStyle={{ color: "#52c41a" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Frequência Média"
              value={stats?.averageAttendanceRate || 0}
              suffix="%"
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: "#faad14" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Total de Alunos"
              value={stats?.totalStudents || 0}
              prefix={<UserOutlined />}
              valueStyle={{ color: "#722ed1" }}
            />
          </Card>
        </Col>
      </Row>

      <Card title="Calendário do Mês" style={{ borderRadius: 8 }}>
        <Calendar
          value={calendarValue}
          cellRender={dateCellRender}
          fullscreen={false}
          onChange={(date) => {
            // Se estamos em meio a uma mudança de painel, ignorar
            if (isPanelChangingRef.current) {
              return;
            }

            const dateStr = date.format("YYYY-MM-DD");
            setCurrentDate(dateStr);
            navigate("/diario");
          }}
          onPanelChange={(date) => {
            // Marcar que estamos mudando o painel
            isPanelChangingRef.current = true;

            // Atualizar o valor do calendário para o novo mês
            setCalendarValue(date);

            const newMonth = date.format("YYYY-MM");
            setCurrentMonth(newMonth);
            loadData(newMonth);

            // Resetar flag após um delay
            setTimeout(() => {
              isPanelChangingRef.current = false;
            }, 300);
          }}
        />
      </Card>
    </div>
  );
};
