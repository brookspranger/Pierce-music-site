import { redirect } from "next/navigation";
import { Dashboard } from "@/components/manager/Dashboard";
import { getSessionUser } from "@/lib/auth";
import { listOutlets } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function ManagerHome() {
  const user = await getSessionUser();
  if (user?.mustChangePassword) redirect("/manager/account");
  const outlets = await listOutlets();
  return <Dashboard initialOutlets={outlets} />;
}
