import { contentfulClient } from "@/lib/contentful";
import { headers } from "next/headers";
import ClientPage from "./todos.client";

export default async function TodosPage() {
  const headerList = await headers();
  const acceptLanguage =
    headerList.get("accept-language")?.split(",")[0].trim() ?? "en-US";

  const todos =
    (
      await contentfulClient.getEntries({
        content_type: "todo",
        select: ["fields"],
      })
    ).items ?? [];

  return <ClientPage defaultAcceptLang={acceptLanguage} todos={todos} />;
}
