import { redirect } from "next/navigation";

// RootPage sends the site root to the mail home page.
export default function RootPage(): never {
  redirect('/home');
}
