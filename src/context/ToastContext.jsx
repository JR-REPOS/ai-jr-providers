import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { NotificationService } from '@services/NotificationService';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const remove = useCallback((id) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  const push = useCallback((toast) => {
    setToasts((t) => [...t, toast]);
    setTimeout(() => remove(toast.id), 3500);
  }, [remove]);

  useEffect(() => NotificationService.subscribe(push), [push]);

  return (
    <ToastContext.Provider value={{ toasts, remove }}>
      {children}
      <div className="toast-container">
        {toasts.map((t) => (
          <div key={t.id} className={`toast toast-${t.type}`} onClick={() => remove(t.id)}>
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
