"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Box } from "@mui/material";
import PauseButton from "@/components/general/PauseButton";
import { useDarkScheme, useReducedMotion, useTabVisible } from "@/lib/useMediaQuery";
import { colors } from "@/theme/tokens";

const GIVE_UP_MS = 5000; // a film that hasn't started by then leaves its still in place
const FILM_FRAME_MS = 38; // just under one frame at 24 a second
const FADE_MS = 1200; // a film that is switched off keeps moving while it fades

// Safari plays .webm but not its transparency.
const isSafari = () => {
  const ua = navigator.userAgent;
  return /iPhone|iPad/.test(ua) || (/Safari/.test(ua) && !/Chrome|Chromium|Android|Firefox/.test(ua));
};

// Joins the two halves of a `safari` film (picture above, mask below) on the canvas.
function makePainter(video, canvas, { width, height }) {
  const out = canvas.getContext("2d");
  const buffer = document.createElement("canvas");
  buffer.width = width;
  buffer.height = height * 2;
  const both = buffer.getContext("2d", { willReadFrequently: true });
  return () => {
    both.drawImage(video, 0, 0, width, height * 2);
    const picture = both.getImageData(0, 0, width, height);
    const mask = both.getImageData(0, height, width, height).data;
    for (let i = 0; i < mask.length; i += 4) picture.data[i + 3] = mask[i];
    out.putImageData(picture, 0, 0);
  };
}

// A film from src/data/films.js: muted, looping, without controls. Its still
// picture is on screen until the first frame has been drawn, and stays there for
// visitors who prefer less motion or if the film can't play. The film loads
// when it is first needed and stops off screen and in a hidden tab.
//   play     false = switched off (e.g. another hero tab is chosen); it starts
//            again from the beginning when it becomes true
//   paused   true = hold the current frame (the visitor pressed pause)
//   pauseButton   true = its own pause button, in the corner
//   fit, position   object-fit and object-position, to fill a box with it
//   sizes, priority for the still picture
function Film({ film, play = true, paused = false, pauseButton, fit = "contain", position = "50% 50%", sizes, priority, sx }) {
  const boxRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const dark = useDarkScheme();
  const tabVisible = useTabVisible();
  const [inView, setInView] = useState(false);
  const [needed, setNeeded] = useState(false);
  const [playingSrc, setPlayingSrc] = useState(null);
  const [held, setHeld] = useState(false); // with its own button

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => setInView(entries.at(-1).isIntersecting));
    observer.observe(boxRef.current);
    return () => observer.disconnect();
  }, []);

  const wanted = play && inView && reducedMotion === false;
  if (wanted && !needed) setNeeded(true);
  const mounted = needed && reducedMotion === false;

  const masked = mounted && Boolean(film.safari) && isSafari();
  let file = film.webm ?? (dark ? film.dark : film.light);
  if (masked) file = film.safari;
  const src = `/media/${file}`;
  const running = mounted && wanted && !paused && !held && tabVisible;
  const started = mounted && playingSrc === src;

  // From the beginning each time it is switched on.
  useEffect(() => {
    const video = videoRef.current;
    if (play && video && video.currentTime > 0) video.currentTime = 0;
  }, [play]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    if (running) {
      // Refused or blocked: the still stays.
      video.play().catch(() => {});
      return undefined;
    }
    if (play) {
      video.pause();
      return undefined;
    }
    const timer = setTimeout(() => video.pause(), FADE_MS);
    return () => clearTimeout(timer);
  }, [running, play, src]);

  // Give up on a film that never starts, and stop downloading it.
  useEffect(() => {
    if (!running || started) return undefined;
    const video = videoRef.current;
    const timer = setTimeout(() => {
      if (video.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) video.preload = "none";
    }, GIVE_UP_MS);
    return () => clearTimeout(timer);
  }, [running, started, src]);

  // Safari: copy each frame of the film to the canvas while it runs. Copying is slow,
  // so it happens once per frame of the film, not on every refresh of the screen.
  useEffect(() => {
    const video = videoRef.current;
    if (!masked || !video) return undefined;
    const paint = makePainter(video, canvasRef.current, film);
    const perFrame = "requestVideoFrameCallback" in video;
    let request = 0;
    let painted = 0;
    const next = () => {
      request = perFrame ? video.requestVideoFrameCallback(loop) : requestAnimationFrame(loop);
    };
    const cancel = () => (perFrame ? video.cancelVideoFrameCallback(request) : cancelAnimationFrame(request));
    const loop = (time) => {
      if (!perFrame && time - painted < FILM_FRAME_MS) return next();
      painted = time;
      try {
        if (video.videoWidth !== film.width) throw new Error("no picture");
        paint();
      } catch {
        setPlayingSrc(null); // back to the still
        return undefined;
      }
      setPlayingSrc(src);
      if (!video.paused) next();
      return undefined;
    };
    const start = () => {
      cancel();
      loop(performance.now());
    };
    video.addEventListener("playing", start);
    return () => {
      cancel();
      video.removeEventListener("playing", start);
    };
  }, [masked, film, src]);

  const fill = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: fit, objectPosition: position };
  return (
    <Box ref={boxRef} sx={{ position: "relative", display: "block", aspectRatio: `${film.width} / ${film.height}`, ...sx }}>
      <Image
        src={`/media/${film.still}`}
        alt={film.alt}
        fill
        sizes={sizes}
        preload={priority}
        style={{ objectFit: fit, objectPosition: position, opacity: started ? 0 : 1 }}
      />
      {mounted && (
        <video
          key={src}
          ref={videoRef}
          src={src}
          muted
          playsInline
          preload="auto"
          loop={!film.loopFrom}
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
          onPlaying={masked ? undefined : () => setPlayingSrc(src)}
          onError={() => setPlayingSrc(null)}
          onEnded={(e) => {
            e.currentTarget.currentTime = film.loopFrom;
            e.currentTarget.play().catch(() => {});
          }}
          // WebKit draws the film on the canvas at the size it has on the page, so
          // the hidden Safari film keeps its full size, scaled out of the way.
          style={masked ? { position: "absolute", top: 0, left: 0, width: film.width, height: film.height * 2, transform: "scale(.01)", transformOrigin: "0 0", opacity: 0, pointerEvents: "none" } : { ...fill, opacity: started ? 1 : 0, pointerEvents: "none" }}
        />
      )}
      {masked && (
        <canvas ref={canvasRef} width={film.width} height={film.height} aria-hidden="true" style={{ ...fill, opacity: started ? 1 : 0, pointerEvents: "none" }} />
      )}
      {pauseButton && started && (
        <PauseButton
          what="the film"
          paused={held}
          onClick={() => setHeld(!held)}
          sx={{ position: "absolute", right: 0, bottom: "16px", backgroundColor: colors.card, "&:hover": { color: colors.link } }}
        />
      )}
    </Box>
  );
}

export default Film;
