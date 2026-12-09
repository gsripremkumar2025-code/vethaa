import { createFileRoute } from "@tanstack/react-router";
import { AccountForm } from "../components/account-form";
export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login Preview | Vethaa Dairy" },
      { name: "description", content: "Explore the sample Vethaa Dairy account login experience." },
      { property: "og:title", content: "Login Preview | Vethaa Dairy" },
      {
        property: "og:description",
        content: "Welcome back to Vethaa Dairy. Account demonstration only.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <AccountForm />,
});
