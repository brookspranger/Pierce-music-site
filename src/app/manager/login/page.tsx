import { redirect } from "next/navigation";
import { LoginForm } from "@/components/manager/LoginForm";
import { SetupForm } from "@/components/manager/SetupForm";
import { deskPasswordReady, getSessionUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const user = await getSessionUser();
  if (user) redirect("/manager");
  const ready = await deskPasswordReady();
  return (
    <main className="login-screen">
      <div className="login-card">
        <p className="kicker">Private desk</p>
        <h1>{ready ? "Manager login" : "Set up the desk"}</h1>
        <p>For the people working Pierce&apos;s release. Fans stay on the public site.</p>
        {ready ? <LoginForm /> : <SetupForm />}
        <p className="note">
          <a href="/">Back to Pierce</a>
        </p>
      </div>
    </main>
  );
}
