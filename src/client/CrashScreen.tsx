import { RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import { Button, Countdown, CrashNote, CrashState } from "../components/ui/track-lite";
import type { ReportError } from "./error-reporter";

const countdownSeconds = 60;
const crashWindow = 10 * 60 * 1000;
const crashesBeforeManualReload = 3;
const crashesKey = "tracklite.crashes";

type CrashScreenProps = { error: unknown; report: ReportError; reload?: () => void };

export function CrashScreen({ error, report, reload = reloadPage }: CrashScreenProps) {
  const [autoReload] = useState(() => recordCrash() < crashesBeforeManualReload);
  const [seconds, setSeconds] = useState(countdownSeconds);

  useEffect(() => report("page-crashed", error, { digest: digestOf(error) }), [report, error]);

  useEffect(() => {
    if (!autoReload) return;
    const timer = setInterval(() => setSeconds((left) => Math.max(left - 1, 0)), 1000);
    return () => clearInterval(timer);
  }, [autoReload]);

  useEffect(() => {
    if (seconds === 0) reload();
  }, [seconds, reload]);

  return (
    <CrashState title="Something went wrong">
      {autoReload ? (
        <Countdown
          label={`Reloading in ${seconds} s.`}
          left={seconds}
          total={countdownSeconds}
        />
      ) : (
        <CrashNote>Reload to try again.</CrashNote>
      )}
      <Button
        tone="primary"
        onClick={reload}>
        <RotateCw
          aria-hidden="true"
          className="size-4"
        />
        Reload
      </Button>
    </CrashState>
  );
}

function reloadPage() {
  window.location.reload();
}

function recordCrash() {
  try {
    const now = Date.now();
    const stored: unknown = JSON.parse(sessionStorage.getItem(crashesKey) ?? "[]");
    const recent = (Array.isArray(stored) ? stored : []).filter(
      (time): time is number => typeof time === "number" && now - time < crashWindow,
    );
    sessionStorage.setItem(crashesKey, JSON.stringify([...recent, now]));
    return recent.length + 1;
  } catch {
    return 1;
  }
}

function digestOf(error: unknown) {
  const digest = (error as { digest?: unknown } | null)?.digest;
  return typeof digest === "string" ? digest : undefined;
}