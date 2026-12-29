"use client";
import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2, "name"),
  email: z.string().trim().email("email"),
  topic: z.enum(["booking", "private", "other"]),
  message: z.string().trim().min(10, "message"),
});
type Values = z.infer<typeof schema>;
type Key = "name" | "email" | "message";

/** Mock contact form: validates on the client, shows success, sends nothing. */
export function ContactForm() {
  const t = useTranslations("contact.form");
  const [v, setV] = useState<Values>({ name: "", email: "", topic: "booking", message: "" });
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(v);
    if (!r.success) {
      const errs: typeof errors = {};
      for (const i of r.error.issues) errs[i.path[0] as Key] ??= t(`errors.${i.path[0] as Key}`);
      setErrors(errs);
      document.getElementById(`c-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setState("sending");
    setTimeout(() => setState("sent"), 700);
  };

  if (state === "sent") {
    return (
      <div role="status" className="rounded-sm bg-bg-2 p-6">
        <p className="font-semibold tracking-[-0.02em] text-3xl">{t("success", { name: v.name.trim().split(" ")[0] })}</p>
        <button type="button" onClick={() => (setV({ ...v, message: "" }), setState("idle"))} className="mt-6 link">{t("again")}</button>
      </div>
    );
  }

  const set = (k: keyof Values, val: string) => {
    setV({ ...v, [k]: val });
    if (errors[k as Key]) setErrors({ ...errors, [k]: undefined });
  };
  const field = "field mt-2";
  const label = "font-semibold";
  const err = (k: Key) => errors[k] && <p id={`ce-${k}`} className="mt-2 text-sm text-danger">{errors[k]}</p>;
  const aria = (k: Key) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `ce-${k}` : undefined });

  return (
    <form noValidate onSubmit={submit} className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
      <div>
        <label htmlFor="c-name" className={label}>{t("name")}</label>
        <input id="c-name" autoComplete="name" value={v.name} onChange={(e) => set("name", e.target.value)} className={field} {...aria("name")} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="c-email" className={label}>{t("email")}</label>
        <input id="c-email" type="email" autoComplete="email" value={v.email} onChange={(e) => set("email", e.target.value)} className={field} {...aria("email")} />
        {err("email")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="c-topic" className={label}>{t("topic")}</label>
        <select id="c-topic" value={v.topic} onChange={(e) => set("topic", e.target.value)} className={field}>
          {(["booking", "private", "other"] as const).map((k) => <option key={k} value={k}>{t(`topics.${k}`)}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="c-message" className={label}>{t("message")}</label>
        <textarea id="c-message" rows={5} value={v.message} onChange={(e) => set("message", e.target.value)} className={`${field} resize-y`} {...aria("message")} />
        {err("message")}
      </div>
      <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
        <button type="submit" disabled={state === "sending"} className="btn btn-primary">
          {state === "sending" ? t("sending") : t("send")}
        </button>
        <p className="text-sm text-muted">{t("demo")}</p>
      </div>
    </form>
  );
}
