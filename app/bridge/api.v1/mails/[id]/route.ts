import { getMailById } from "@/services/mail";

// GET /bridge/api.v1/mails/[id] returns one stored message and its rendered body.
export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  try {
    const mail = await getMailById(id);
    if (!mail) {
      return Response.json(
        { status: "failure", error: { code: "mailnotfound", description: "Email was not found." } },
        { status: 404 },
      );
    }
    return Response.json({ status: "success", result: mail });
  } catch (error) {
    console.error("Failed to load email for API client:", error);
    return Response.json(
      { status: "failure", error: { code: "mailloadfailed", description: "Email could not be loaded." } },
      { status: 503 },
    );
  }
}
