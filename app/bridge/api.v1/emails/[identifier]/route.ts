import { z } from "zod";

import { deleteStoredMail, updateMailReadStatus } from "@/services/mail-status";

const updateReadStatusSchema = z.union([
  z.object({ read: z.boolean() }),
  z.object({ status: z.enum(["read", "unread"]) }),
]);

// PATCH /bridge/api.v1/emails/[identifier] marks an email as read or unread.
export async function PATCH(request: Request, context: { params: Promise<{ identifier: string }> }) {
  const { identifier } = await context.params;
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { status: "failure", error: { code: "invalidjson", description: "Request body must be valid JSON." } },
      { status: 400 },
    );
  }

  const parsed = updateReadStatusSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { status: "failure", error: { code: "invalidstatus", description: "Provide read as a boolean or status as read or unread." } },
      { status: 400 },
    );
  }

  const read = "read" in parsed.data ? parsed.data.read : parsed.data.status === "read";
  try {
    const result = await updateMailReadStatus(identifier, read);
    if (!result) {
      return Response.json(
        { status: "failure", error: { code: "mailnotfound", description: "Email was not found." } },
        { status: 404 },
      );
    }

    return Response.json({ status: "success", result });
  } catch (error) {
    console.error("Failed to update email read status:", error);
    return Response.json(
      { status: "failure", error: { code: "mailstatusupdatefailed", description: "Email status could not be updated." } },
      { status: 503 },
    );
  }
}

// DELETE /bridge/api.v1/emails/[identifier] removes a saved email by UUID or mailer identifier.
export async function DELETE(_request: Request, context: { params: Promise<{ identifier: string }> }) {
  const { identifier } = await context.params;
  try {
    const result = await deleteStoredMail(identifier);
    if (!result) {
      return Response.json(
        { status: "failure", error: { code: "mailnotfound", description: "Email was not found." } },
        { status: 404 },
      );
    }

    return Response.json({ status: "success", result });
  } catch (error) {
    console.error("Failed to delete email:", error);
    return Response.json(
      { status: "failure", error: { code: "maildeletefailed", description: "Email could not be deleted." } },
      { status: 503 },
    );
  }
}
