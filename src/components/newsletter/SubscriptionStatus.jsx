"use client";

import { useState } from "react";
import { Box, Typography } from "@mui/material";
import HeaderSpace from "@/components/common/HeaderSpace";
import { cardGapSx } from "@/components/general/CallBand";
import CtaButton from "@/components/general/CtaButton";
import { pageWidthSx } from "@/components/general/PageSection";
import { CARD_RADIUS, colors, SECTION_Y } from "@/theme/tokens";

// The card on the confirm and unsubscribe pages. `done`: gold line, for a finished step.
export function StatusCard({ done, title, children, action }) {
  return (
    <Box sx={cardGapSx}>
      <Box component="section" sx={{ backgroundColor: colors.mist }}>
        <HeaderSpace />
        <Box sx={{ ...pageWidthSx, py: SECTION_Y }}>
          <Box role="status" sx={{ boxSizing: "border-box", maxWidth: 620, p: "clamp(24px, 3vw, 40px)", borderRadius: CARD_RADIUS, backgroundColor: colors.card }}>
            <Box sx={done && { pt: "22px", borderTop: `3px solid ${colors.gold}` }}>
              <Typography variant="h3" component="h1" sx={{ mb: "10px" }}>{title}</Typography>
              <Typography sx={{ mb: "24px", color: "text.body", overflowWrap: "anywhere" }}>{children}</Typography>
              {action}
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export const LinkButton = ({ href, children }) => <CtaButton href={href} variant="alt" arrow={false}>{children}</CtaButton>;

// `kind` "confirm" or "unsubscribe": shows the question and a button; the
// button calls the API, then the card shows the result. Nothing changes until
// the button is clicked, so mail scanners that open links can't trigger it.
export function SubscriptionAction({ kind, token, email, newsletterName }) {
  const [state, setState] = useState("idle"); // idle | working | done | error
  const confirm = kind === "confirm";
  const name = newsletterName;

  const run = async () => {
    if (state === "working") return;
    setState("working");
    try {
      const res = await fetch(`/api/newsletter/${kind}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  };

  if (state === "done") {
    return confirm ? (
      <StatusCard done title="You're subscribed" action={<LinkButton href="/newsletter">Read past issues</LinkButton>}>
        The next issue will arrive in your inbox. Until then, read past issues.
      </StatusCard>
    ) : (
      <StatusCard done title="You've been unsubscribed" action={<LinkButton href="/">Back to 14labs.co</LinkButton>}>
        You won&apos;t receive any more newsletters. You can subscribe again at any time.
      </StatusCard>
    );
  }

  if (state === "error") {
    return (
      <StatusCard title="Something went wrong" action={<LinkButton href="/newsletter">Go to {name}</LinkButton>}>
        This link may have expired. Please try again, or subscribe again from the {name} page.
      </StatusCard>
    );
  }

  const strongEmail = <Box component="strong" sx={{ color: "text.primary" }}>{email}</Box>;
  return confirm ? (
    <StatusCard
      title="Confirm your subscription"
      action={<CtaButton arrow={false} onClick={run} aria-disabled={state === "working"}>Confirm subscription</CtaButton>}
    >
      Click below to receive {name} from 14Labs at {strongEmail}.
    </StatusCard>
  ) : (
    <StatusCard
      title={`Unsubscribe from ${name}?`}
      action={<CtaButton variant="alt" arrow={false} onClick={run} aria-disabled={state === "working"}>Unsubscribe</CtaButton>}
    >
      You will stop receiving the newsletter at {strongEmail}.
    </StatusCard>
  );
}
