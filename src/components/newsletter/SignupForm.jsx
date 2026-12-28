"use client";

import { useId, useState } from "react";
import { visuallyHidden } from "@mui/utils";
import { Box, Typography } from "@mui/material";
import CtaButton from "@/components/general/CtaButton";
import { isValidEmail } from "@/lib/email";
import { getNewsletter } from "@/services/dataService";
import { colors, media, PILL_RADIUS } from "@/theme/tokens";

const { signup } = getNewsletter();

const fieldSx = {
  display: "flex",
  alignItems: "center",
  gap: "6px",
  boxSizing: "border-box",
  p: "4px",
  border: `1.5px solid ${colors.field}`,
  borderRadius: PILL_RADIUS,
  backgroundColor: "background.paper",
  "&:focus-within": { borderColor: "link", boxShadow: `0 0 0 2px ${colors.link}` },
  "&:has([aria-invalid='true'])": { borderColor: "error.main" },
  "& input[type='email']": {
    flex: "1 1 0",
    minWidth: 0,
    height: 44,
    boxSizing: "border-box",
    p: "0 8px 0 18px",
    border: 0,
    outline: "0 !important",
    backgroundColor: "transparent",
    color: "text.primary",
    font: "inherit",
    "&::placeholder": { color: "text.soft", opacity: 1 },
  },
  "& .MuiButtonBase-root": { flex: "0 0 auto" },
  [media.small]: {
    "& .MuiButtonBase-root": { px: "16px", "& svg": { display: "none" } },
    "& input[type='email']": { pl: "14px", "&::placeholder": { fontSize: 14 } },
  },
};

// The form is gone when the confirmation appears, so the focus moves there.
const focusOnShow = (element) => element?.focus();

// Newsletter sign-up: email field and button, then the consent line. After a
// successful request it is replaced by "Check your inbox to confirm".
function SignupForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState({ status: "idle" }); // idle | sending | done | error
  const inputId = useId();
  const errorId = useId();

  const submit = async (e) => {
    e.preventDefault();
    if (state.status === "sending") return;
    const form = new FormData(e.currentTarget);
    const address = email.trim();
    if (!isValidEmail(address)) {
      setState({ status: "error", message: address ? signup.invalidEmail : signup.missingEmail });
      document.getElementById(inputId).focus();
      return;
    }
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: address, company: form.get("company") }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || signup.failed);
      setState({ status: "done" });
    } catch (err) {
      setState({ status: "error", message: err.message });
    }
  };

  if (state.status === "done") {
    return (
      <Box ref={focusOnShow} tabIndex={-1} role="status" sx={{ maxWidth: 500, pt: "18px", borderTop: `3px solid ${colors.gold}` }}>
        <Typography variant="h4" component="p" sx={{ mb: "6px" }}>{signup.doneTitle}</Typography>
        <Typography sx={{ mb: "14px", color: "text.body", overflowWrap: "anywhere" }}>{signup.doneText(email.trim())}</Typography>
        <Box
          component="button"
          type="button"
          onClick={() => setState({ status: "idle", again: true })}
          sx={{ minHeight: 44, p: 0, border: 0, backgroundColor: "transparent", color: "link", font: "inherit", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: "4px", cursor: "pointer" }}
        >
          {signup.again}
        </Box>
      </Box>
    );
  }

  const error = state.status === "error";
  const sending = state.status === "sending";
  return (
    <Box component="form" onSubmit={submit} noValidate sx={{ position: "relative" }}>
      {/* Hidden from people; bots that fill in every field give themselves away. */}
      <Box component="input" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" sx={visuallyHidden} />
      <Box component="label" htmlFor={inputId} sx={{ display: "block", mb: 1, fontSize: 15, fontWeight: 600 }}>Email address</Box>
      <Box sx={fieldSx}>
        <input
          id={inputId}
          type="email"
          name="email"
          autoComplete="email"
          autoFocus={state.again}
          placeholder="name@example.com"
          maxLength={254}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={error}
          aria-describedby={errorId}
        />
        <CtaButton type="submit" aria-disabled={sending}>{sending ? "Subscribing…" : "Subscribe"}</CtaButton>
      </Box>
      <Typography id={errorId} role="alert" variant="body2" sx={{ mt: 1, fontWeight: 500, color: "error.main" }}>{error && state.message}</Typography>
      <Typography variant="body2" sx={{ mt: "6px", color: "text.soft" }}>{signup.consent}</Typography>
    </Box>
  );
}

export default SignupForm;
