import { prisma } from "@neup/core/database/prisma";

const dispositions = {
  rejected: "reject",
  quarantined: "quarrantine",
} as const;

// GET /bridge/api.v1/mails/unaccepted/{disposition} returns only that unaccepted mail type.
export async function GET(_request: Request, context: { params: Promise<{ disposition: string }> }) {
  const { disposition } = await context.params;
  if (!(disposition in dispositions)) {
    return Response.json(
      { status: "failure", error: { code: "invaliddisposition", description: "Disposition must be rejected or quarantined." } },
      { status: 400 },
    );
  }

  const storedDisposition = dispositions[disposition as keyof typeof dispositions];
  try {
    const emails = await prisma.emailMessageUnaccepted.findMany({
      where: { disposition: storedDisposition },
      orderBy: { id: "desc" },
    });
    return Response.json({ status: "success", result: emails });
  } catch (error) {
    console.error("Failed to load unaccepted emails:", error);
    return Response.json(
      { status: "failure", error: { code: "fetchfailed", description: "Unaccepted emails could not be loaded." } },
      { status: 503 },
    );
  }
}
