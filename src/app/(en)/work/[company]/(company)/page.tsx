import { CompanyPage } from "@/components/pages/WorkPages";
import { companyParams, workMetadata } from "@/lib/workMetadata";
import type { Metadata } from "next";

type Props = { params: Promise<{ company: string }> };

// An unknown company, an old flat study address among them, calls notFound() (FR-008).
export function generateStaticParams() {
  return companyParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { company } = await params;
  return workMetadata(`/work/${company}`, "en");
}

export default async function Page({ params }: Props) {
  const { company } = await params;
  return <CompanyPage company={company} locale="en" />;
}
