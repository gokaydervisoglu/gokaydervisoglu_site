import "@once-ui-system/core/css/styles.css";
import "@once-ui-system/core/css/tokens.css";
import "@/resources/custom.css";

import classNames from "classnames";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import { routing } from "@/i18n/routing";
import { fonts, renderContent, style } from "@/resources";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RouteGuard } from "@/components/RouteGuard";
import { PageBackground } from "@/components/PageBackground";
import { ThemeSync } from "@/components/ThemeSync";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const { home } = renderContent(t);

  return {
    title: home.title,
    description: home.description,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages({ locale });
  const clientMessages = {
    nav: messages.nav,
    karma: {
      nav: (messages.karma as Record<string, unknown> | undefined)?.nav,
    },
  };

  const themeConfig = {
    brand: style.brand,
    accent: style.accent,
    neutral: style.neutral,
    solid: style.solid,
    "solid-style": style.solidStyle,
    border: style.border,
    surface: style.surface,
    transition: style.transition,
    scaling: style.scaling,
  };

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={classNames(fonts.body.variable, fonts.code.variable)}
      data-brand={style.brand}
      data-accent={style.accent}
      data-neutral={style.neutral}
      data-solid={style.solid}
      data-solid-style={style.solidStyle}
      data-border={style.border}
      data-surface={style.surface}
      data-transition={style.transition}
      data-scaling={style.scaling}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const root = document.documentElement;
                  const config = ${JSON.stringify(themeConfig)};
                  Object.entries(config).forEach(([key, value]) => {
                    root.setAttribute('data-' + key, value);
                  });
                  const resolveTheme = (themeValue) => {
                    if (!themeValue || themeValue === 'system') {
                      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                    }
                    return themeValue;
                  };
                  const savedTheme = localStorage.getItem('data-theme');
                  root.setAttribute('data-theme', resolveTheme(savedTheme));
                  Object.keys(config).forEach(key => {
                    const value = localStorage.getItem('data-' + key);
                    if (value) {
                      root.setAttribute('data-' + key, value);
                    }
                  });
                } catch (e) {
                  console.error('Failed to initialize theme:', e);
                  document.documentElement.setAttribute('data-theme', 'dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body className="appBody">
        <ThemeSync locale={locale} />
        <PageBackground />
        <NextIntlClientProvider messages={clientMessages}>
          <div className="appTopSpacer" aria-hidden="true" />
          <Header />
          <div className="appMain">
            <div className="appMainInner">
              <RouteGuard>{children}</RouteGuard>
            </div>
          </div>
          <Footer />
        </NextIntlClientProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
