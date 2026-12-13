import { Account } from "@/components/manager/Account";
import { getSessionUser } from "@/lib/auth";
import { listUsers } from "@/lib/data";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const user = await getSessionUser();
  if (!user) redirect("/manager/login");
  const people = await listUsers();
  return <Account current={user} people={people} />;
}
