"use client";

import React from "react";

export default function MailToButton({
  email,
  subject,
  children,
  className,
}: {
  email: string;
  subject?: string;
  children: React.ReactNode;
  className?: string;
}) {
  function handleClick(e: React.MouseEvent) {
    e.preventDefault();
    const subj = subject ? `?subject=${encodeURIComponent(subject)}` : "";
    // try open in new tab, fallback to location.href
    try {
      window.open(`mailto:${email}${subj}`);
    } catch (err) {
      window.location.href = `mailto:${email}${subj}`;
    }
  }

  return (
    <a href={`mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
