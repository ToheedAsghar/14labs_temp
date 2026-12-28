"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Box, Typography } from "@mui/material";
import CtaButton from "@/components/general/CtaButton";
import { EmailLink } from "@/components/general/CallBand";
import { CONTACT_LIMITS } from "@/lib/contactForm";
import { isValidEmail } from "@/lib/email";
import { getContact } from "@/services/dataService";
import { CARD_RADIUS, colors, IMAGE_RADIUS, media } from "@/theme/tokens";

const { topics } = getContact();

const checks = {
  name: (value) => !value && "Enter your name.",
  email: (value) =>
    (!value && "Enter your email address.") || (!isValidEmail(value) && "Check the email address. It should look like name@example.com."),
  message: (value) => !value && "Tell us what you’d like to talk about.",
};

const labelSx = { display: "block", mb: "7px", p: 0, fontSize: 15, fontWeight: 600 };
const inputSx = {
  display: "block",
  boxSizing: "border-box",
  width: "100%",
  minHeight: 46,
  p: "0 14px",
  border: `1.5px solid ${colors.field}`,
  borderRadius: IMAGE_RADIUS,
  backgroundColor: colors.card,
  color: colors.ink,
  font: "inherit",
  "&[aria-invalid='true']": { borderColor: colors.error },
};

function Field({ name, label, error, multiline, ...input }) {
  return (
    <div>
      <Box component="label" htmlFor={name} sx={labelSx}>{label}</Box>
      <Box
        component={multiline ? "textarea" : "input"}
        id={name}
        name={name}
        maxLength={CONTACT_LIMITS[name]}
        aria-required="true"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        sx={[inputSx, multiline && { p: "13px 16px", resize: "vertical" }]}
        {...input}
      />
      {error && <Typography id={`${name}-error`} role="alert" sx={{ mt: "6px", fontSize: 15, fontWeight: 500, color: "error.main" }}>{error}</Typography>}
    </div>
  );
}

function TopicField({ chosen = topics[0].id }) {
  return (
    <Box component="fieldset" sx={{ display: "flex", flexWrap: "wrap", gap: "0 26px", minWidth: 0, m: 0, p: 0, border: 0 }}>
      <Box component="legend" sx={{ ...labelSx, width: "100%" }}>What is it about?</Box>
      {topics.map(({ id, label }) => (
        <Box
          component="label"
          key={id}
          sx={{ display: "inline-flex", alignItems: "center", gap: "9px", minHeight: 44, cursor: "pointer", "& input": { width: 20, height: 20, m: 0, accentColor: colors.link } }}
        >
          <input type="radio" name="topic" value={id} defaultChecked={id === chosen} />
          {label}
        </Box>
      ))}
    </Box>
  );
}

// Starts with the topic of the link that led here (/contact?topic=research).
function TopicFieldFromLink() {
  const wanted = useSearchParams().get("topic");
  const chosen = topics.find((topic) => topic.id === wanted)?.id;
  return <TopicField key={chosen} chosen={chosen} />;
}

// The form is gone when this appears, so the focus moves here.
const focusOnShow = (element) => element?.focus();

function Sent({ name, email, onAgain }) {
  return (
    <Box
      ref={focusOnShow}
      tabIndex={-1}
      role="status"
      sx={{ maxWidth: 560, pt: "22px", borderTop: `3px solid ${colors.gold}` }}
    >
      <Typography variant="h3" component="h2" sx={{ mb: "10px" }}>Message sent</Typography>
      <Typography sx={{ mb: "22px", fontSize: 18, color: "text.body", overflowWrap: "anywhere" }}>Thank you, {name}. We’ll reply to {email}.</Typography>
      <CtaButton variant="alt" arrow={false} onClick={onAgain}>Write another message</CtaButton>
    </Box>
  );
}

// Sends to /api/contact, with the chosen topic as the subject.
function ContactForm() {
  const [state, setState] = useState({ status: "idle", errors: {} }); // idle | sending | failed | sent
  const { status, errors } = state;

  const submit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const values = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, value.trim()]));

    const found = Object.fromEntries(Object.entries(checks).map(([name, check]) => [name, check(values[name])]).filter(([, error]) => error));
    const [first] = Object.keys(found);
    if (first) {
      setState({ status: "idle", errors: found });
      form.elements[first].focus();
      return;
    }

    setState({ status: "sending", errors: {} });
    const { topic, ...fields } = values;
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, subject: topics.find(({ id }) => id === topic).subject }),
      });
      if (res.ok) {
        setState({ status: "sent", errors: {}, name: fields.name.split(/\s+/)[0], email: fields.email });
        return;
      }
      // 400 and 429 come with a message the visitor can act on.
      const { error } = res.status === 400 || res.status === 429 ? await res.json() : {};
      setState({ status: "failed", errors: {}, reason: error });
    } catch {
      setState({ status: "failed", errors: {} });
    }
  };

  const cardSx = { boxSizing: "border-box", p: "clamp(20px, 2.3vw, 32px)", borderRadius: CARD_RADIUS, backgroundColor: colors.card };

  if (status === "sent") {
    return (
      <Box sx={cardSx}>
        <Sent name={state.name} email={state.email} onAgain={() => setState({ status: "idle", errors: {}, again: true })} />
      </Box>
    );
  }

  return (
    <Box component="form" onSubmit={submit} noValidate sx={{ ...cardSx, display: "flex", flexDirection: "column", gap: "16px" }}>
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", gap: "16px", alignItems: "start", [media.medium]: { gridTemplateColumns: "minmax(0,1fr)" } }}>
        <Field name="name" label="Full name" type="text" autoComplete="name" autoFocus={state.again} error={errors.name} />
        <Field name="email" label="Email address" type="email" autoComplete="email" error={errors.email} />
      </Box>
      {/* The address is only known in the browser; until then the first topic is chosen. */}
      <Suspense fallback={<TopicField />}>
        <TopicFieldFromLink />
      </Suspense>
      <Field name="message" label="Message" multiline rows={4} error={errors.message} />
      {/* Hidden from people; messages from bots that fill it in are ignored. */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
      {status === "failed" && (
        <Typography role="alert" sx={{ pt: "14px", borderTop: `3px solid ${colors.error}`, "& a": { color: "text.primary" } }}>
          {state.reason ?? <>We couldn’t send your message. Please try again, or write to <EmailLink />.</>}
        </Typography>
      )}
      <Box sx={{ display: "flex" }}>
        <CtaButton type="submit" aria-disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</CtaButton>
      </Box>
    </Box>
  );
}

export default ContactForm;
