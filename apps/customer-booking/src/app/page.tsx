import { headers } from "next/headers";

export default async function BookingPage() {
  const headersList = await headers();
  const slug = headersList.get("x-org-slug") ?? "";

  return <h1>Book with {slug}</h1>;
}
