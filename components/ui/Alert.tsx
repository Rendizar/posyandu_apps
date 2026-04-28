import { CheckCircle, AlertCircle, XCircle } from "lucide-react";

interface AlertProps {
  type: "success" | "warning" | "error" | "info";
  message: string;
  onClose?: () => void;
}

export default function Alert({ type, message, onClose }: AlertProps) {
  const bgColor = {
    success: "bg-green-50",
    warning: "bg-yellow-50",
    error: "bg-red-50",
    info: "bg-blue-50",
  }[type];

  const borderColor = {
    success: "border-green-200",
    warning: "border-yellow-200",
    error: "border-red-200",
    info: "border-blue-200",
  }[type];

  const textColor = {
    success: "text-green-700",
    warning: "text-yellow-700",
    error: "text-red-700",
    info: "text-blue-700",
  }[type];

  const Icon = {
    success: CheckCircle,
    warning: AlertCircle,
    error: XCircle,
    info: AlertCircle,
  }[type];

  return (
    <div className={`${bgColor} border ${borderColor} rounded-lg p-4 flex items-center gap-3 mb-4`}>
      <Icon className={textColor} size={20} />
      <p className={textColor}>{message}</p>
      {onClose && (
        <button onClick={onClose} className="ml-auto text-gray-500">
          ✕
        </button>
      )}
    </div>
  );
}
