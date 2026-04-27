import { redirect } from "next/navigation";

// `/onboarding` has no UI of its own — always start at the persona step.
export default function Page() {
  redirect("/onboarding/persona");
}
