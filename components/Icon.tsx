import * as L from "lucide-react";
export function Icon({ name, className }: { name: string; className?: string }) {
  const C = (L as unknown as Record<string, React.ComponentType<{ className?: string }>>)[name] ?? L.Circle;
  return <C className={className} />;
}
