import { CompanyPage } from "@/components/pages/WorkPages";
import { companyParams, workMetadata } from "@/lib/workMetadata";
import type { Metadata } from "next";

type Props = { params: Promise<{ company: string }> };

export function generateStaticParams() {
  return companyParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { company } = await params;
  return workMetadata(`/work/${company}`, "ko");
}

export default async function Page({ params }: Props) {
  const { company } = await params;
  return <CompanyPage company={company} locale="ko" />;
}
