import { useState, useEffect } from 'react';
import { usePage } from '@inertiajs/react';
import { cn } from '@/lib/cn';
import { X, CheckCircle, AlertTriangle } from 'lucide-react';

export function FlashMessages() {
  const { flash } = usePage().props;
  const [visible, setVisible] = useState<{ notice?: string; alert?: string }>({});

  useEffect(() => {
    if (flash?.notice || flash?.alert) {
      setVisible({ notice: flash.notice, alert: flash.alert });

      const timer = setTimeout(() => {
        setVisible({});
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [flash?.notice, flash?.alert]);

  if (!visible.notice && !visible.alert) return null;

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm">
      {visible.notice && (
        <Toast
          message={visible.notice}
          variant="success"
          onDismiss={() => setVisible((v) => ({ ...v, notice: undefined }))}
        />
      )}
      {visible.alert && (
        <Toast
          message={visible.alert}
          variant="danger"
          onDismiss={() => setVisible((v) => ({ ...v, alert: undefined }))}
        />
      )}
    </div>
  );
}

function Toast({
  message,
  variant,
  onDismiss,
}: {
  message: string;
  variant: 'success' | 'danger';
  onDismiss: () => void;
}) {
  const Icon = variant === 'success' ? CheckCircle : AlertTriangle;

  return (
    <div
      className={cn(
        'flex items-start gap-3 px-4 py-3 rounded-lg border shadow-lg animate-in slide-in-from-right',
        variant === 'success' && 'bg-accent-green/10 border-accent-green/30 text-accent-green',
        variant === 'danger' && 'bg-accent-red/10 border-accent-red/30 text-accent-red',
      )}
    >
      <Icon className="w-5 h-5 shrink-0 mt-0.5" />
      <p className="text-sm flex-1">{message}</p>
      <button onClick={onDismiss} className="shrink-0 hover:opacity-70 transition-opacity">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
