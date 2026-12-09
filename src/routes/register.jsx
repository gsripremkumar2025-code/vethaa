import { createFileRoute } from "@tanstack/react-router";
import { AccountForm } from "../components/account-form";
export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Registration Preview | Vethaa Dairy" },
      {
        name: "description",
        content: "Explore the sample Vethaa Dairy account registration experience.",
      },
      { property: "og:title", content: "Registration Preview | Vethaa Dairy" },
      {
        property: "og:description",
        content: "A fresh beginning with Vethaa Dairy. Registration demonstration only.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <AccountForm register />,
});
