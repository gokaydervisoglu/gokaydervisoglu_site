"use client";

import { useState } from "react";
import Image from "next/image";
import { person, social } from "@/resources";
import styles from "@/app/[locale]/contact/contact.module.scss";
import k from "@/components/karma/karma.module.scss";
import { KIcon } from "@/components/karma/Icons";
import { useTranslations } from "next-intl";

export function ContactClient() {
  const t = useTranslations("contact");
  const tk = useTranslations("karma");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const validateEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const { name, email, message } = formData;

    if (!name.trim()) {
      showToast(t("errorName"), "error");
      return;
    }

    if (!email.trim() || !validateEmail(email)) {
      showToast(t("errorEmail"), "error");
      return;
    }

    if (!message.trim()) {
      showToast(t("errorMessage"), "error");
      return;
    }

    const mailtoLink = `mailto:${person.email}?subject=Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(message + "\n\n---\nSent from gokaydervisoglu.com")}`;

    showToast(t("successRedirect"), "success");

    setTimeout(() => {
      window.location.href = mailtoLink;
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const linkedinLink = social.find((s) => s.name === "LinkedIn")?.link || "";
  const githubLink = social.find((s) => s.name === "GitHub")?.link || "";

  const items = [
    { icon: "mail", label: t("email"), value: person.email, href: `mailto:${person.email}` },
    { icon: "linkedin", label: t("linkedin"), value: t("linkedinDesc"), href: linkedinLink },
    { icon: "github", label: t("github"), value: t("githubDesc"), href: githubLink },
    { icon: "pin", label: t("location"), value: t("locationValue") },
  ];

  return (
    <main className={k.wrap}>
      <div className={k.contact}>
        <section className={k.contactInfo}>
          <div className={k.idrow} style={{ gap: 14 }}>
            <Image
              className={k.contactAvatar}
              src={person.avatar}
              alt={person.name}
              width={128}
              height={128}
              sizes="64px"
            />
            <div>
              <p style={{ fontWeight: 600 }}>{person.name}</p>
              <p className={k.muted} style={{ fontSize: 14 }}>
                {tk("about.eyebrow")}
              </p>
            </div>
          </div>
          <h1>{t("heading")}</h1>
          <p className={k.muted} style={{ fontSize: 17, lineHeight: 1.6 }}>
            {t("subtitle")}
          </p>
          <ol className={k.ctl}>
            {items.map((item) => {
              const body = (
                <>
                  <span>{item.label}</span>
                  <span>{item.value}</span>
                </>
              );
              const external = item.href?.startsWith("http");
              return (
                <li key={item.label}>
                  <span className={k.tile}>
                    <KIcon name={item.icon} size={18} />
                  </span>
                  {item.href ? (
                    <a
                      className={k.ctlItem}
                      href={item.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                    >
                      {body}
                    </a>
                  ) : (
                    <div className={k.ctlItem}>{body}</div>
                  )}
                </li>
              );
            })}
          </ol>
        </section>

        <form onSubmit={handleSubmit} className={`${k.card} ${k.form}`} noValidate>
          <h2>{t("sendMessage")}</h2>
          <label>
            {t("nameLabel")}
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder={t("namePlaceholder")}
            />
          </label>
          <label>
            {t("emailLabel")}
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder={t("emailPlaceholder")}
            />
          </label>
          <label>
            {t("messageLabel")}
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder={t("messagePlaceholder")}
              rows={5}
            />
          </label>
          <button type="submit" className={`${k.btn} ${k.btnPri}`}>
            <KIcon name="send" /> {t("sendButton")}
          </button>
        </form>
      </div>

      {toast && <div className={`${styles.toast} ${styles[toast.type]}`}>{toast.message}</div>}
    </main>
  );
}
