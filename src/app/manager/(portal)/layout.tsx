import { redirect } from "next/navigation";
import { Shell } from "@/components/manager/Shell";
import { getSessionUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();
  if (!user) redirect("/manager/login");
  return <Shell user={user}>{children}</Shell>;
}
