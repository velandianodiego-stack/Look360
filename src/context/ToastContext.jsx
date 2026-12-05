import { createContext, useCallback, useContext, useState } from 'react';

const ToastContext = createContext(null);
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }) {
  const [msg, setMsg] = useState(null);
  const toast = useCallback((text, tipo = 'info') => {
    setMsg({ text, tipo });
    setTimeout(() => setMsg(null), 3500);
  }, []);
  return (
    <ToastContext.Provider value={toast}>
      {children}
      {msg && <div className={`toast toast-${msg.tipo}`} role="status">{msg.text}</div>}
    </ToastContext.Provider>
  );
}
