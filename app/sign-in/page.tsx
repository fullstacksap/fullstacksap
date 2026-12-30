import type { Metadata } from "next";
import AccountCard from "../components/account/AccountCard";
import { providersOn, signInOn } from "@/lib/sign-in";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Take your progress along to your other computers.",
  robots: { index: false },
};

export default function SignInPage() {
  return (
    <main className="grid min-h-[80svh] place-items-center px-5 pt-24 pb-16">
      <div className="panel w-full max-w-sm p-8">
        <AccountCard on={signInOn} providers={providersOn} />
      </div>
    </main>
  );
}
