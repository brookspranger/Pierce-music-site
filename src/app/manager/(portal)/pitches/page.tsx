import { redirect } from "next/navigation";
import { Pitches } from "@/components/manager/Pitches";
import { getSessionUser } from "@/lib/auth";
import { getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function PitchesPage() {
  const user = await getSessionUser();
  if (user?.mustChangePassword) redirect("/manager/account");
  const settings = await getSettings();
  return <Pitches initialSettings={settings} />;
}
