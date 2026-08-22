import { redirect } from "next/navigation";

export default function Home() {
  // Start already inside one open conversation.
  redirect("/conversation");
}
