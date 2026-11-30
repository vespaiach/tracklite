"use client";

import { FileQuestion } from "lucide-react";
import { Link } from "../../components/leave-guard";
import { AppBar, buttonClass, EmptyState } from "../../components/ui/track-lite";

export default function NotFound() {
  return (
    <>
      <AppBar>{null}</AppBar>
      <main className="grid flex-1 place-items-center">
        <EmptyState
          icon={<FileQuestion />}
          heading="h1"
          title="Not found"
          actions={
            <Link
              href="/my-issues"
              className={buttonClass({})}>
              Go to My issues
            </Link>
          }
        />
      </main>
    </>
  );
}