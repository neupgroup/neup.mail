import { redirect } from "next/navigation";

// RootPage redirects the root route to the home page.
export default function RootPage() {
  redirect("/home");
}
