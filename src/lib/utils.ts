import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Função 'cn' (classNames): Combina classes e resolve conflitos
// Exemplo de uso: cn("bg-red-500", isAtivo && "bg-green-500")
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}