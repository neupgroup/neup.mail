import { HomePage } from "@/app/home/page";

type MailRouteProps = { params: Promise<{ id: string }> };

// MailRoute keeps the inbox layout and selects the email from the root-level id.
export default async function MailRoute({ params }: MailRouteProps) {
  const { id } = await params;
  return <HomePage selectedMailId={id} />;
}
