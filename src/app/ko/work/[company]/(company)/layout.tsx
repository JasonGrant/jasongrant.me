import { CompanyChrome } from "@/components/pages/WorkPages";

export default async function KoreanCompanyLayout({
  children,
  params,
}: { children: React.ReactNode; params: Promise<{ company: string }> }) {
  const { company } = await params;
  return (
    <CompanyChrome company={company} locale="ko">
      {children}
    </CompanyChrome>
  );
}
