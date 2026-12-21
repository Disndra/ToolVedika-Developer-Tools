import React from "react";
import {
  Braces,
  CheckCircle2,
  Minimize2,
  FileCode2,
  Table,
  FileJson,
  Code2,
  FileCode,
  Palette,
  FileTerminal,
  Database,
  Minimize,
  Scissors,
  Zap,
  DatabaseZap,
  Lock,
  Unlock,
  Link2,
  Unlink,
  KeyRound,
  Code,
  Fingerprint,
  ShieldCheck,
  Key,
  Regex,
  Clock,
  Pipette,
  GitCompareArrows,
  FileText,
  FileCheck2,
  Wrench,
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Braces,
  CheckCircle2,
  Minimize2,
  FileCode2,
  Table,
  FileJson,
  Code2,
  FileCode,
  Palette,
  FileTerminal,
  Database,
  Minimize,
  Scissors,
  Zap,
  DatabaseZap,
  Lock,
  Unlock,
  Link2,
  Unlink,
  KeyRound,
  Code,
  Fingerprint,
  ShieldCheck,
  Key,
  Regex,
  Clock,
  Pipette,
  GitCompareArrows,
  FileText,
  FileCheck2,
  Wrench,
};

export function ToolIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name] || Wrench;
  return <Icon className={className} />;
}
