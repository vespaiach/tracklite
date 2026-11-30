"use client";

import { Lock } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "../../../components/leave-guard";
import { AppBar, AppBarTitle, buttonClass, EmptyState } from "../../../components/ui/track-lite";

export function SettingsTitle({ title }: { title: string }) {
  return (
    <AppBar>
      <AppBarTitle>{title}</AppBarTitle>
    </AppBar>
  );
}

export function NoPermission() {
  return (
    <main className="grid flex-1 place-items-center">
      <EmptyState
        icon={<Lock />}
        title="You don't have permission to do that."
        actions={
          <Link
            href="/my-issues"
            className={buttonClass({})}>
            Go to My issues
          </Link>
        }
      />
    </main>
  );
}

export function TableFrame({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-line bg-raised [contain:inline-size]">
      {children}
    </div>
  );
}