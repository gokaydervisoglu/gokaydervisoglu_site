import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { generatePageMetadata } from "@/lib/seo";
import { baseURL, renderContent } from "@/resources";
import { ContactClient } from "./ContactClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const { contact } = renderContent(t);

  return generatePageMetadata({
    title: contact.title,
    description: contact.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(contact.title)}`,
    path: contact.path,
  });
}

export default async function Contact({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = await getMessages({ locale });
  const karma = messages.karma as { about?: { eyebrow?: string } } | undefined;
  const contactMessages = {
    contact: messages.contact,
    karma: {
      about: {
        eyebrow: karma?.about?.eyebrow,
      },
    },
  };

  return (
    <NextIntlClientProvider messages={contactMessages}>
      <ContactClient />
    </NextIntlClientProvider>
  );
}
