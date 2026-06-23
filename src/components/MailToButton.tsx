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
  return (
    <a href={`mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`} className={className}>
      {children}
    </a>
  );
}
