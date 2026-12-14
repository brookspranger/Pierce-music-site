import { redirect } from "next/navigation";
import { ShowsDesk } from "@/components/manager/ShowsDesk";
import { getSessionUser } from "@/lib/auth";
import { listShows } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function ManagerShowsPage() {
  const user = await getSessionUser();
  if (user?.mustChangePassword) redirect("/manager/account");
  const shows = await listShows();
  return <ShowsDesk initialShows={shows} />;
}
