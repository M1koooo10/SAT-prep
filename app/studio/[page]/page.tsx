import { notFound } from "next/navigation";
import Studio from "../../../components/Studio";
import { pages } from "../../../lib/navigation";
export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ page: string }>;
  searchParams: Promise<{ domain?: string }>;
}) {
  const { page } = await params;
  if (!Object.hasOwn(pages, page)) notFound();
  return <Studio page={page} domain={(await searchParams).domain || ""} />;
}
