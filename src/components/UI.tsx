import { 
  Plus, 
  Search, 
  Trash2, 
  Edit2, 
  ChevronRight, 
  Activity, 
  MapPin, 
  Calendar,
  AlertCircle,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { motion } from 'motion/react';

interface CardProps {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export function Card({ title, children, icon, action, className = "" }: CardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 ${className}`}
    >
      <div className="px-6 py-4 border-bottom border-neutral-100 flex items-center justify-between bg-neutral-50/50">
        <div className="flex items-center gap-2">
          {icon && <span className="text-emerald-600">{icon}</span>}
          <h3 className="font-display font-semibold text-neutral-800 uppercase tracking-wider text-xs">{title}</h3>
        </div>
        {action && <div>{action}</div>}
      </div>
      <div className="p-6">
        {children}
      </div>
    </motion.div>
  );
}

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = "", 
  ...props 
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger', size?: 'sm' | 'md' | 'lg' }) {
  
  const variants = {
    primary: "bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm",
    secondary: "bg-neutral-800 text-white hover:bg-neutral-900",
    outline: "border border-neutral-200 hover:bg-neutral-50 text-neutral-700",
    ghost: "hover:bg-neutral-100 text-neutral-600",
    danger: "bg-rose-50 text-rose-600 hover:bg-rose-100"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base"
  };

  return (
    <button 
      className={`inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all active:scale-95 disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function Badge({ children, variant = 'neutral' }: { children: React.ReactNode, variant?: 'neutral' | 'success' | 'warning' | 'error' | 'info' }) {
  const variants = {
    neutral: "bg-neutral-100 text-neutral-600",
    success: "bg-emerald-50 text-emerald-700",
    warning: "bg-amber-50 text-amber-700",
    error: "bg-rose-50 text-rose-700",
    info: "bg-blue-50 text-blue-700"
  };

  return (
    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${variants[variant]}`}>
      {children}
    </span>
  );
}

export function Input({ icon: Icon, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { icon?: any }) {
  return (
    <div className="relative group">
      {Icon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-emerald-500 transition-colors">
          <Icon size={18} />
        </div>
      )}
      <input 
        className={`w-full bg-white border border-neutral-200 rounded-xl py-2 pr-4 ${Icon ? 'pl-10' : 'pl-4'} focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm`}
        {...props}
      />
    </div>
  );
}
