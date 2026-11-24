import { InstituteProvider } from "@/features/tenancy/provider";

export default function PsyInstituteLayout({ children }: { children: React.ReactNode }) {
  return <InstituteProvider slug="psy">{children}</InstituteProvider>;
}
