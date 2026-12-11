import {
  Heading,
  Text,
  Button,
  RevealFx,
  Column,
  Badge,
  Row,
  Schema,
  Meta,
} from "@once-ui-system/core";
import { baseURL, renderContent } from "@/resources";
import { person } from "@/resources";
import { Mailchimp } from "@/components";
import { getTranslations, setRequestLocale } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const { home } = renderContent(t);

  return Meta.generate({
    title: home.title,
    description: home.description,
    baseURL: baseURL,
    path: home.path,
    image: home.image,
  });
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale });
  const { home, about } = renderContent(t);

  return (
    <Column
      maxWidth="m"
      gap="xl"
      horizontal="center"
      vertical="center"
      style={{ minHeight: "calc(100vh - 120px)" }}
    >
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={home.path}
        title={home.title}
        description={home.description}
        image={`/api/og/generate?title=${encodeURIComponent(home.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Column fillWidth horizontal="center" gap="m">
        <Column maxWidth="s" horizontal="center" align="center">
          {home.featured.display && (
            <RevealFx
              fillWidth
              horizontal="center"
              paddingTop="16"
              paddingBottom="32"
              paddingLeft="12"
            >
              <Badge
                background="brand-alpha-weak"
                paddingX="12"
                paddingY="4"
                onBackground="neutral-strong"
                textVariant="label-default-s"
                arrow={false}
                href={home.featured.href}
              >
                <Row paddingY="2">{home.featured.title}</Row>
              </Badge>
            </RevealFx>
          )}
          <RevealFx translateY="4" fillWidth horizontal="center" paddingBottom="16">
            <Heading wrap="balance" variant="display-strong-l">
              {home.headline}
            </Heading>
          </RevealFx>
          <RevealFx translateY="8" delay={0.2} fillWidth horizontal="center" paddingBottom="32">
            <Text wrap="balance" onBackground="neutral-weak" variant="heading-default-xl">
              {home.subline}
            </Text>
          </RevealFx>
          <RevealFx paddingTop="12" delay={0.4} horizontal="center">
            <Row gap="16" horizontal="center" vertical="center" wrap>
              <Button
                id="projects"
                data-border="rounded"
                href={locale === "tr" ? "/tr/work" : "/work"}
                variant="primary"
                size="m"
                arrowIcon
              >
                {t("home.viewProjects")}
              </Button>
              <Button
                id="contact"
                data-border="rounded"
                href={locale === "tr" ? "/tr/contact" : "/contact"}
                variant="secondary"
                size="m"
              >
                {t("home.getInTouch")}
              </Button>
              <Button
                id="cv"
                data-border="rounded"
                href="/cv/gokay-dervisoglu-cv.pdf"
                variant="tertiary"
                size="m"
                prefixIcon="document"
              >
                {t("home.downloadCV")}
              </Button>
            </Row>
          </RevealFx>
        </Column>
      </Column>
      <Mailchimp />
    </Column>
  );
}
