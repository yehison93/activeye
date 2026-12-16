import { useState, useEffect } from "react";

const STORAGE_KEY = "activEye_therapy_logs";

const useClinicalTracking = () => {
  const [logs, setLogs] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
  }, [logs]);

  const addSession = (sessionData) => {
    const newLog = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      duration: sessionData.duration,
      eye: sessionData.eye,
      mode: sessionData.mode,
      patchOpacity: sessionData.patchOpacity,
      dicopticMode: sessionData.dicopticMode,
      dicopticContrast: sessionData.dicopticContrast,
      ipd: sessionData.ipd,
      content: sessionData.content,
      completed: sessionData.completed,
      notes: sessionData.notes || "",
    };
    setLogs((prev) => [...prev, newLog]);
    return newLog;
  };

  const getStats = () => {
    const totalSessions = logs.length;
    const totalDuration = logs.reduce((sum, log) => sum + (log.duration || 0), 0);
    const completedSessions = logs.filter((log) => log.completed).length;
    const adherence = totalSessions > 0 ? Math.round((completedSessions / totalSessions) * 100) : 0;
    const lastSession = logs.length > 0 ? logs[logs.length - 1] : null;

    return {
      totalSessions,
      totalDuration,
      completedSessions,
      adherence,
      lastSession,
    };
  };

  const exportLogs = () => {
    const dataStr = JSON.stringify(logs, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `activEye-therapy-log-${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const getSessionsByEye = () => {
    const byEye = { left: 0, right: 0 };
    logs.forEach((log) => {
      if (log.eye === "left") byEye.left++;
      if (log.eye === "right") byEye.right++;
    });
    return byEye;
  };

  return {
    logs,
    addSession,
    getStats,
    exportLogs,
    getSessionsByEye,
  };
};

export default useClinicalTracking;
