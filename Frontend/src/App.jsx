import { useEffect, useState } from "react";
import { ConfigProvider, theme } from "antd";
import AppRoutes from "./routes/AppRoutes";

function App() {
  const [isDark, setIsDark] = useState(
    () => document.documentElement.getAttribute("data-theme") === "dark" || localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    const syncTheme = () => {
      setIsDark(document.documentElement.getAttribute("data-theme") === "dark");
    };
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          colorPrimary: "#4f46e5",
          borderRadius: 10,
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
          colorBgContainer: isDark ? "#1e293b" : "#ffffff",
          colorBgElevated: isDark ? "#1e293b" : "#ffffff",
          colorText: isDark ? "#f8fafc" : "#0f172a",
          colorTextSecondary: isDark ? "#cbd5e1" : "#475569",
          colorBorder: isDark ? "#334155" : "#e2e8f0",
        },
      }}
    >
      <AppRoutes />
    </ConfigProvider>
  );
}

export default App;
