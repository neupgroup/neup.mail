import { prisma } from "@neup/core/database/prisma";

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

// updateMailReadStatus updates an email by database UUID, mailer identifier, or legacy mail ID.
export async function updateMailReadStatus(identifier: string, read: boolean) {
  const databaseStatus = read ? "opened" : "unopened";
  const apiStatus = read ? "read" : "unread";

  let emailMessage = uuidPattern.test(identifier)
    ? await prisma.emailMessage.findUnique({ where: { id: identifier }, select: { id: true } })
    : null;

  emailMessage ??= await prisma.emailMessage.findUnique({
    where: { mailerIdentifier: identifier },
    select: { id: true },
  });

  if (emailMessage) {
    await prisma.emailMessage.update({
      where: { id: emailMessage.id },
      data: { status: databaseStatus },
    });
    return { identifier, status: apiStatus };
  }

  const legacyMail = await prisma.mailBody.findUnique({ where: { id: identifier }, select: { id: true } });
  if (!legacyMail) return null;

  await prisma.mailBody.update({
    where: { id: legacyMail.id },
    data: { status: apiStatus },
  });

  return { identifier, status: apiStatus };
}

// deleteStoredMail removes a saved message by database UUID or upstream mailer identifier.
export async function deleteStoredMail(identifier: string) {
  let emailMessage = uuidPattern.test(identifier)
    ? await prisma.emailMessage.findUnique({ where: { id: identifier }, select: { id: true } })
    : null;

  emailMessage ??= await prisma.emailMessage.findUnique({
    where: { mailerIdentifier: identifier },
    select: { id: true },
  });

  if (emailMessage) {
    await prisma.emailMessage.delete({ where: { id: emailMessage.id } });
    return { identifier };
  }

  const legacyMail = await prisma.mailBody.findUnique({ where: { id: identifier }, select: { id: true } });
  if (!legacyMail) return null;

  await prisma.mailBody.delete({ where: { id: legacyMail.id } });
  return { identifier };
}
