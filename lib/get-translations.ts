import { contentfulClient } from "./contentful";

export interface TranslationEntry {
  key: string;
  value: string;
  "en-US": string;
  "vi-VN": string;
}

export async function getTranslations(): Promise<TranslationEntry[]> {
  try {
    const entries = await contentfulClient.getEntries({
      content_type: "stringResource",
      select: ["fields"],
    });

    const translationData = entries.items.map((item: any) => ({
      key: item.fields.key,
      value: item.fields.value,
      "en-US": item.fields["enEs"] || "",
      "vi-VN": item.fields["viVn"] || "",
    }));

    return translationData;
  } catch (error) {
    console.error("Error fetching translations from Contentful:", error);
    return [];
  }
}
