import { redirect } from "next/navigation";

import { HomePage } from "@/app/home/page";

type RootPageProps = { params: Promise<{ id?: string }> };

// RootPage shows the inbox or opens the email addressed by a root-level id.
export default async function RootPage({ params }: RootPageProps) {
  const { id } = await params;
  return <HomePage selectedMailId={id} />;
}
