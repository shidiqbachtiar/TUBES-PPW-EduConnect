import { useEffect, useState } from "react";
import { api } from "./api";

export function useData(...paths) {
  const key = paths.filter(Boolean).join("|");
  const [result, setResult] = useState({ key: null });
  const [version, setVersion] = useState(0);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);
  useEffect(() => {
    const controller = new AbortController();
    const endpoints = key ? key.split("|") : [];
    Promise.all(endpoints.map((path) => api(path, { signal: controller.signal })))
      .then((values) => {
        if (!controller.signal.aborted) {
          const data = Object.fromEntries(endpoints.map((path, index) => [path.split("?")[0].slice(1), values[index]]));
          setResult({ key, data });
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted) setResult({ key, error: error.message });
      });
    return () => controller.abort();
  }, [key, version]);

  const refresh = () => setVersion((current) => current + 1);
  async function save(path, method, body, message) {
    setSaving(true);
    setNotice(null);
    try {
      await api(path, { method, body });
      setNotice({ message });
      refresh();
      return true;
    } catch (error) {
      setNotice({ message: error.message, failed: true });
      return false;
    } finally {
      setSaving(false);
    }
  }
  return {
    data: result.key === key ? result.data : undefined,
    error: result.key === key ? result.error : undefined,
    notice, saving, save, refresh,
  };
}
