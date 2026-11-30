"use client";

import { Archive } from "lucide-react";
import { formatDate } from "../../../../client/dates";
import {
  EmptyState,
  ListCard,
  ListCardEntry,
  ListCardRow,
  SettingsLayout,
} from "../../../../components/ui/track-lite";
import type { ProjectSummary } from "../../../../contract";

export function ArchivedProjects({ projects }: { projects: ProjectSummary[] }) {
  if (projects.length === 0) {
    return (
      <SettingsLayout medium>
        <EmptyState
          icon={<Archive />}
          title="No archived projects."
        />
      </SettingsLayout>
    );
  }

  return (
    <SettingsLayout medium>
      <ListCard label="Archived projects">
        {projects.map((project) => (
          <ListCardRow key={project.key}>
            <ListCardEntry
              icon={<Archive />}
              href={`/project/${project.key}`}
              name={project.name}
              suffix={project.key}
              note={project.archivedAt && <ArchivedOn at={project.archivedAt} />}
            />
          </ListCardRow>
        ))}
      </ListCard>
    </SettingsLayout>
  );
}

function ArchivedOn({ at }: { at: string }) {
  return (
    <>
      Archived <time dateTime={at}>{formatDate(at)}</time>
    </>
  );
}