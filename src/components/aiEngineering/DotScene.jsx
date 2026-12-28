"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Box } from "@mui/material";
import { createDotScene } from "@/components/aiEngineering/createDotScene";
import PauseButton from "@/components/general/PauseButton";
import { useReducedMotion, useTabVisible } from "@/lib/useMediaQuery";
import { colors, media } from "@/theme/tokens";

const stageSx = {
  position: "relative",
  minWidth: 0,
  height: "clamp(400px, 37vw, 520px)",
  [media.compact]: { height: 400 },
  [media.phone]: { width: "100%", height: "clamp(340px, 62vw, 520px)" },
};

// Larger than its column, so the dots have room to fly.
const sceneSx = {
  position: "absolute",
  inset: "-64px max(-3.4vw, -44px) -28px -7vw",
  maskImage: "linear-gradient(90deg, transparent, #000 12%)",
  "& canvas": { position: "absolute", inset: 0, display: "block", width: "100%", height: "100%", touchAction: "pan-y", cursor: "grab" },
  "& canvas:active": { cursor: "grabbing" },
  "& canvas, & img": { transition: "opacity .4s ease" },
  [media.compact]: { inset: "-20px -18px -10px", maskImage: "none" },
};

const stepSx = {
  minHeight: 44,
  p: 0,
  border: 0,
  backgroundColor: "transparent",
  color: "brand.onNavy",
  font: "inherit",
  fontSize: 15,
  lineHeight: "44px",
  "button&": { cursor: "pointer" },
  "button&:hover": { color: "common.white" },
  '&[aria-pressed="true"], &[data-current="true"]': {
    color: "common.white",
    fontWeight: 600,
    textDecoration: `underline 2px ${colors.teal}`,
    textUnderlineOffset: "8px",
  },
  // Room for the bold text, so its neighbours don't move.
  "&::after": { content: "attr(data-label)", display: "block", height: 0, overflow: "hidden", visibility: "hidden", fontWeight: 600 },
  "@media (max-width:420px)": { fontSize: 14 },
};

// The hero scene of the AI engineering page: dots of light form loose pages, a
// network that reads them, and a tidy table. The still picture (the table) is
// there first, and stays for visitors who prefer less motion and where WebGL is
// missing. The dots react to the pointer anywhere in the section around it. The pause
// button also stops the small drawings further down the page (see BuildArt).
function DotScene({ scene }) {
  const stageRef = useRef(null);
  const holderRef = useRef(null);
  const sceneRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const tabVisible = useTabVisible();
  const [inView, setInView] = useState(false);
  // "waiting" for the scene, "live", or "still" when it can't run.
  const [state, setState] = useState("waiting");
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  const isStill = reducedMotion || state === "still";
  const isLive = state === "live" && !isStill;

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => setInView(entries.at(-1).isIntersecting), { rootMargin: "80px" });
    observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, []);

  // The canvas is made here, not in the markup: once its WebGL is given back it can't be used again.
  useEffect(() => {
    if (reducedMotion !== false) return undefined;
    const canvas = document.createElement("canvas");
    // After the first paint, because making the dots takes a moment.
    const timer = setTimeout(() => {
      holderRef.current.append(canvas);
      sceneRef.current = createDotScene(canvas, {
        area: stageRef.current.closest("section"),
        onStep: setStep,
        onLive: (live) => setState(live ? "live" : "still"),
      });
      if (!sceneRef.current) {
        canvas.remove();
        setState("still");
      }
    });
    return () => {
      clearTimeout(timer);
      sceneRef.current?.destroy();
      sceneRef.current = null;
      canvas.remove();
      setState("waiting");
      setStep(0);
    };
  }, [reducedMotion]);

  const running = isLive && inView && tabVisible && !paused;
  useEffect(() => {
    if (running) sceneRef.current?.play();
    else sceneRef.current?.pause();
  }, [running]);

  useEffect(() => {
    const page = stageRef.current.closest("main");
    page.toggleAttribute("data-paused", paused);
    return () => page.removeAttribute("data-paused");
  }, [paused]);

  // The dots have to move to show another step.
  const show = (i) => {
    setPaused(false);
    sceneRef.current?.show(i);
  };

  const last = scene.steps.length - 1;
  return (
    <Box ref={stageRef} sx={stageSx}>
      <Box role="img" aria-label={scene.alt} sx={sceneSx}>
        <Image
          src={`/media/${scene.still}`}
          alt=""
          fill
          preload
          sizes="(max-width:699px) 145vw, (max-width:1020px) 600px, 60vw"
          style={{ objectFit: "cover", opacity: isLive ? 0 : 1 }}
        />
        <Box ref={holderRef} sx={{ "& canvas": { opacity: isLive ? 1 : 0 } }} />
      </Box>
      <Box sx={{ position: "absolute", left: "50%", bottom: 0, transform: "translateX(-50%)", display: "flex", alignItems: "center", gap: "20px", [media.narrow]: { gap: "10px" }, "@media (max-width:349.95px)": { flexDirection: "column", gap: 0 } }}>
        <PauseButton what="the moving pictures" paused={paused} onClick={() => setPaused(!paused)} sx={{ backgroundColor: "rgba(255,255,255,.12)", color: "common.white", "&:hover": { backgroundColor: "rgba(255,255,255,.22)" } }} />
        <Box
          role={isStill ? undefined : "group"}
          aria-label={isStill ? undefined : "Show a step"}
          sx={{ display: "flex", gap: "26px", whiteSpace: "nowrap", [media.narrow]: { gap: "14px" } }}
        >
          {scene.steps.map((label, i) =>
            // The still shows the last step, so there is nothing to switch.
            isStill ? (
              <Box key={label} component="span" data-label={label} data-current={i === last} sx={stepSx}>{label}</Box>
            ) : (
              <Box key={label} component="button" type="button" data-label={label} aria-pressed={i === step} onClick={() => show(i)} sx={stepSx}>{label}</Box>
            )
          )}
        </Box>
      </Box>
    </Box>
  );
}

export default DotScene;
