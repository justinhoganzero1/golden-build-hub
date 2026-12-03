import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import fitnessOutfitUrl from "@/assets/fitness/oracle-fitness-outfit-green.jpg";
import fitnessIdleClip from "@/assets/fitness/fitness-idle-light.mp4.asset.json";
// Same filmed clips as always, with the office background swapped for the gold studio.
import portrait from "@/assets/avatars/oracle-studio-portrait.jpg";
import blushOverlay from "@/assets/avatars/oracle-blush.png";
import blushClipOverlay from "@/assets/avatars/oracle-blush-clip.png";
// Smooth single-take shot locked to the canonical portrait (same face across the angle drift).
import listeningClip from "@/assets/avatars/oracle-studio-listening-long.webm.asset.json";
import greetingClip from "@/assets/avatars/oracle-studio-clip-greeting.webm.asset.json";
import thinkingClip from "@/assets/avatars/oracle-studio-clip-thinking.webm.asset.json";
import talkingClipUrl from "@/assets/avatars/oracle-clip-talking.webm";
import doneClip from "@/assets/avatars/oracle-studio-clip-done.webm.asset.json";
const listeningClipUrl = listeningClip.url, greetingClipUrl = greetingClip.url, thinkingClipUrl = thinkingClip.url, doneClipUrl = doneClip.url;
import { talkingPose, poseTransform } from "@/lib/talkingMotion";
import { choosePresenterClip, presenterHistory, type PresenterClip } from "@/lib/oracleClipSelection";

export type PresenterState = "idle" | "listening" | "thinking" | "speaking";
/** One-shot spoken clips with real lip-sync and their own audio. */
export type PresenterCue = "greeting" | "done" | null;

interface ClipPlan {
  url: string;
  /** Clips with real speech play their own audio; loops stay muted. */
  audible: boolean;
  loop: boolean;
}

const CUE_CLIPS: Record<Exclude<PresenterCue, null>, ClipPlan> = {
  greeting: { url: greetingClipUrl, audible: true, loop: false },
  done: { url: doneClipUrl, audible: true, loop: false },
};
const THINKING_CLIP: ClipPlan = { url: thinkingClipUrl, audible: true, loop: false };
// Talking loop is no longer shown under device speech: unmatched mouth movement
// looked like bad dubbing. She stays on the calm listening shot with a voice glow.
void talkingClipUrl;

/**
 * Listening angles rotate so she is not always the same shot. Each clip is one
 * steady locked-camera take; the angle changes BETWEEN clips, never mid-clip.
 * Three-quarter left/right clips join this list once filmed (workspace credits
 * pending 2026-10-28); the front clip carries the rotation until then.
 */
const LISTENING_CLIPS: PresenterClip[] = [
  { id: "front", url: listeningClipUrl, states: ["idle", "listening"], approved: true, silent: true },
];

/**
 * Full-bleed presenter. Picks prerecorded clips by state and one-shot cues:
 * greeting/done clips carry real lip-synced speech, "thinking" plays once per
 * request, a muted talking loop sits under device speech, and a premium
 * reply video (real lip-sync of the actual answer) takes top priority when
 * present. Footage is prerecorded — never presented as a live camera feed.
 */
export default function OraclePresenterStage({ state, image, userId, cue, onCueDone, replyVideoUrl, onReplyVideoDone, standbyUrl, blush = null }: {
  state: PresenterState;
  image?: string;
  userId?: string;
  cue?: PresenterCue;
  onCueDone?: () => void;
  /** Premium pay-per-use video reply: real lip-sync of the actual answer. */
  replyVideoUrl?: string | null;
  onReplyVideoDone?: () => void;
  /** Longer silent standby loop shown after a stretch of no activity. */
  standbyUrl?: string;
  /** Embarrassed flush on her cheeks after a burp ("soft") or fart ("full"). */
  blush?: "soft" | "full" | null;
}) {
  const video = useRef<HTMLVideoElement>(null);
  // Keep the portrait visible until this exact clip has a decoded frame.
  const [readyClip, setReadyClip] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [playBlocked, setPlayBlocked] = useState(false);
  const [thinkingPlayed, setThinkingPlayed] = useState(false);
  const [listeningUrl, setListeningUrl] = useState(LISTENING_CLIPS[0].url);
  const anglePickedRef = useRef(false);
  // An unavailable earlier cue must not permanently hide a later reply.
  useEffect(() => { setFailed(false); setPlayBlocked(false); }, [replyVideoUrl, cue, state]);

  // Reset the one-shot thinking clip each time a new request starts.
  useEffect(() => { if (state !== "thinking") setThinkingPlayed(false); }, [state]);
  useEffect(() => () => { video.current?.pause(); }, []);

  // Pick a fresh listening angle each time she settles back to listening.
  useEffect(() => {
    if (state !== "listening" && state !== "idle") { anglePickedRef.current = false; return; }
    if (anglePickedRef.current) return;
    anglePickedRef.current = true;
    const key = `oracle-presenter-history:${userId || "anon"}`;
    let recent: string[] = [];
    try { recent = JSON.parse(localStorage.getItem(key) || "[]"); } catch { /* ignore */ }
    const clip = choosePresenterClip(LISTENING_CLIPS, state, recent);
    if (clip) {
      setListeningUrl(clip.url);
      try { localStorage.setItem(key, JSON.stringify(presenterHistory(recent, clip.id))); } catch { /* ignore */ }
    }
  }, [state, userId]);

  // A custom outfit picture replaces the prerecorded loops (filmed in her
  // original outfit); a generated reply video still plays on top.
  // The bundled workout outfit has its own filmed silent waiting loop.
  const fitnessLook = !!image && image.includes(fitnessOutfitUrl);
  const plan: ClipPlan | null = image
    ? (replyVideoUrl ? { url: replyVideoUrl, audible: true, loop: false } : fitnessLook ? { url: fitnessIdleClip.url, audible: false, loop: true } : null)
    : replyVideoUrl
      ? { url: replyVideoUrl, audible: true, loop: false }
      : cue
        ? CUE_CLIPS[cue]
        : state === "thinking" && !thinkingPlayed
          ? THINKING_CLIP
          : standbyUrl && (state === "idle" || state === "listening")
            ? { url: standbyUrl, audible: false, loop: true }
            : { url: listeningUrl, audible: false, loop: true };

  // Audible clips need a play() attempt with sound; if the browser blocks
  // unmuted autoplay (no gesture yet), fall back to muted so she still moves.
  useEffect(() => {
    const v = video.current;
    if (!v || !plan) return;
    v.muted = !plan.audible;
    const tryPlay = () => v.play().catch(() => {
      if (replyVideoUrl) { setPlayBlocked(true); return; }
      v.muted = true; v.play().catch(() => {});
    });
    if (v.readyState >= 2) tryPlay();
    else v.addEventListener("canplay", tryPlay, { once: true });
    return () => v.removeEventListener("canplay", tryPlay);
  }, [plan?.url, replyVideoUrl]);

  // Voice level: gentle head-and-shoulder sway while she speaks (no generated
  // clip, no mouth movement — it is a talking motion, not lip-sync).
  // Camera sway removed: the rocking motion made members seasick.
  const talking = false && state === "speaking" && !replyVideoUrl && !cue;
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = body.current;
    if (!el) return;
    if (!talking || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) { el.style.transform = ""; return; }
    let frame = 0; const start = performance.now();
    const tick = (now: number) => { el.style.transform = poseTransform(talkingPose((now - start) / 1000)); frame = requestAnimationFrame(tick); };
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); el.style.transition = "transform 400ms ease-out"; el.style.transform = ""; };
  }, [talking]);

  const handleEnded = () => {
    if (replyVideoUrl) onReplyVideoDone?.();
    else if (cue) onCueDone?.();
    else if (state === "thinking") setThinkingPlayed(true);
  };

  // Phones keep full-bleed "cover"; wider screens (tablets, desktop) switch to
  // "contain" so the whole presenter is visible instead of a cropped close-up.
  const framing = "h-full w-full object-cover object-center [@media(min-aspect-ratio:3/5)]:object-contain";
  return <div className="absolute inset-0 overflow-hidden" data-testid="oracle-presenter-stage">
    <div ref={body} data-testid="oracle-talking-body" data-talking={talking ? "true" : undefined} className="absolute inset-0 origin-[50%_65%] will-change-transform">
    <img src={image || portrait} alt="Oracle AI presenter" className={framing} />
    {plan && !failed && (
      <video
        ref={video}
        key={plan.url + (cue ?? "")}
        src={plan.url}
        muted={!plan.audible}
        autoPlay
        loop={plan.loop}
        playsInline
        data-ignore-app-mute={replyVideoUrl ? "true" : undefined}
        controls={!!replyVideoUrl}
        preload="auto"
        onLoadedData={() => setReadyClip(plan.url + (cue ?? ""))}
        onEnded={plan.loop ? undefined : handleEnded}
        onError={() => setFailed(true)}
        className={`absolute inset-0 motion-reduce:hidden ${framing} ${readyClip === plan.url + (cue ?? "") ? "opacity-100" : "opacity-0"}`}
      />
    )}
    {/* Matches the framing of whatever is showing (still portrait or filmed clip), so the flush lands on her cheeks. */}
    <img src={plan && !failed && !image ? blushClipOverlay : blushOverlay} alt="" aria-hidden data-testid="oracle-blush" data-blush={blush ?? undefined}
      className={`pointer-events-none absolute inset-0 mix-blend-multiply transition-opacity duration-700 ${framing} ${blush === "full" ? "opacity-100" : blush === "soft" ? "opacity-50" : "opacity-0"}`} />
    </div>
    <div className="absolute inset-0 oracle-stage-shade" />
    {replyVideoUrl && (playBlocked || failed) && <div className="absolute inset-0 flex items-center justify-center z-20">
      {failed ? <Button variant="secondary" onClick={onReplyVideoDone}>Video playback unavailable · Close</Button> : <Button variant="secondary" onClick={() => {
        const v = video.current;
        if (!v) return;
        v.muted = false;
        v.play().then(() => setPlayBlocked(false)).catch(() => setPlayBlocked(true));
      }}><Play />Play video reply</Button>}
    </div>}
    {state === "speaking" && !replyVideoUrl && !cue && (
      <div aria-hidden data-testid="oracle-voice-glow" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 animate-pulse bg-gradient-to-t from-primary/30 to-transparent" />
    )}
    <span className="sr-only">{plan && !failed ? replyVideoUrl ? "AI presenter with a newly generated video reply" : "AI presenter using prerecorded footage" : "AI presenter portrait; video is not active"}</span>
  </div>;
}
