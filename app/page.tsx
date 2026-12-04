import { redirect } from "next/navigation";

const basePath = process.env.NEXT_PUBLIC_APP_BASEPATH ?? '';

// RootPage sends the site root to the mail home page.
export default function RootPage(): never {
  redirect(`${basePath}/home`);
}
