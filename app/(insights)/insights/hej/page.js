import HelloScreen from "@/components/HelloScreen";
import { getCurrentProfile } from "@/lib/auth";

export const metadata = {
  title: "Hej",
};

export default async function HelloPage() {
  const profile = await getCurrentProfile();

  return <HelloScreen name={profile?.name} />;
}
