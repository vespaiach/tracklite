"use client";

import { useRouter } from "next/navigation";
import { type KeyboardEvent, type ReactNode, useEffect, useId, useState } from "react";
import { formatDate } from "../../../../client/dates";
import { assigneeOptions, memberNames, toggled } from "../../../../client/IssueCells";
import { priorities, statuses } from "../../../../client/issue-fields";
import { useReturnFocus } from "../../../../client/useReturnFocus";
import { type DescriptionDraft, DescriptionEditor } from "../../../../components/DescriptionEditor";
import { useToast } from "../../../../components/toast";
import {
  Avatar,
  AvatarStack,
  Button,
  FieldError,
  FormStatus,
  IssueEmpty,
  IssueLayout,
  IssueSection,
  IssueSideFoot,
  IssueTitle,
  IssueTitleInput,
  LabelTag,
  Meta,
  MultiPicker,
  Picker,
  PickerItem,
  PickValue,
  PriorityIcon,
  StatusIcon,
} from "../../../../components/ui/track-lite";
import {
  type ActionError,
  type ActionResult,
  type Issue,
  type IssuePriority,
  type IssueStatus,
  issuePriorities,
  issueStatuses,
  type Label,
  type LabelColor,
  type MemberSummary,
  type ProjectSummary,
} from "../../../../contract";
import { Markdown } from "../../../../lib/markdown/Markdown";

export type IssueChange =
  | { title: string }
  | { status: IssueStatus }
  | { priority: IssuePriority }
  | { assignees: string[] }
  | { labelIds: string[] }
  | { description: string; descriptionVersion: number };

export type IssueActions = {
  updateIssue: (change: { id: string } & IssueChange) => Promise<ActionResult<Issue>>;
  createLabel: (label: { key: string; name: string; color: LabelColor }) => Promise<ActionResult<Label>>;
};

export type IssueViewProps = IssueActions & {
  issue: Issue;
  project: ProjectSummary;
  labels: Label[];
  members: MemberSummary[];
  comments: ReactNode;
};

type SaveOutcome = { saved?: Issue; fieldError?: string; refusal?: ActionError };

type Save = (change: IssueChange) => Promise<SaveOutcome>;

const couldNotSave = "Couldn’t save. Try again.";

function useIssueSave(id: string, updateIssue: IssueActions["updateIssue"]): Save {
  const toast = useToast();
  return async (change) => {
    const result = await updateIssue({ id, ...change }).catch(() => undefined);
    if (!result) {
      toast(couldNotSave);
      return {};
    }
    if (result.ok) return { saved: result.data };

    const { kind, fields, message } = result.error;
    const fieldError = kind === "invalid" ? Object.values(fields ?? {})[0] : undefined;
    if (!fieldError) toast(message);
    return { fieldError, refusal: result.error };
  };
}

export function IssueView({ issue, project, labels, members, comments, ...actions }: IssueViewProps) {
  const save = useIssueSave(issue.id, actions.updateIssue);
  const editable = !issue.archived;
  return (
    <IssueLayout
      title={
        editable ? (
          <TitleEditor
            issue={issue}
            save={save}
          />
        ) : (
          <IssueTitle>{issue.title}</IssueTitle>
        )
      }
      main={
        <>
          <Description
            issue={issue}
            members={members}
            editable={editable}
            updateIssue={actions.updateIssue}
          />
          <IssueSection title="Comments">{comments}</IssueSection>
        </>
      }
      side={
        <>
          <StatusField
            issue={issue}
            editable={editable}
            save={save}
          />
          <PriorityField
            issue={issue}
            editable={editable}
            save={save}
          />
          <AssigneesField
            issue={issue}
            members={members}
            editable={editable}
            save={save}
          />
          <LabelsField
            issue={issue}
            labels={labels}
            projectKey={project.key}
            editable={editable}
            save={save}
            createLabel={actions.createLabel}
          />
          <IssueSideFoot>
            <FormStatus>
              {`Created by ${issue.createdBy.fullName}, `}
              <time
                dateTime={issue.createdAt}
                title={new Date(issue.createdAt).toLocaleString()}>
                {formatDate(issue.createdAt)}
              </time>
            </FormStatus>
          </IssueSideFoot>
        </>
      }
    />
  );
}

type FieldProps = { issue: Issue; save: Save };

function TitleEditor({ issue, save }: FieldProps) {
  const errorId = useId();
  const [draft, setDraft] = useState(issue.title);
  const [error, setError] = useState<string>();

  async function submit() {
    if (draft === issue.title) return;
    const { saved, fieldError } = await save({ title: draft });
    setError(fieldError);
    if (saved) setDraft(saved.title);
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      void submit();
    } else if (event.key === "Escape") {
      setDraft(issue.title);
      setError(undefined);
    }
  }

  return (
    <div>
      <h1 className="sr-only">{issue.title}</h1>
      <IssueTitleInput
        aria-label="Title"
        value={draft}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={onKeyDown}
        onBlur={() => {
          if (!error) void submit();
        }}
      />
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </div>
  );
}

function Glyph({ children }: { children: ReactNode }) {
  return <span aria-hidden="true">{children}</span>;
}

function StatusField({ issue, editable, save }: FieldProps & { editable: boolean }) {
  const { name, kind } = statuses[issue.status];
  const value = (
    <>
      <Glyph>
        <StatusIcon status={kind} />
      </Glyph>
      {name}
    </>
  );
  return (
    <Meta label="Status">
      {editable ? (
        <Picker
          label="Status"
          selectedKey={issue.status}
          value={value}
          onChange={(key) => void save({ status: key as IssueStatus })}>
          {issueStatuses.map((key) => (
            <PickerItem
              key={key}
              id={key}
              textValue={statuses[key].name}>
              <Glyph>
                <StatusIcon status={statuses[key].kind} />
              </Glyph>
              {statuses[key].name}
            </PickerItem>
          ))}
        </Picker>
      ) : (
        <PickValue>{value}</PickValue>
      )}
    </Meta>
  );
}

function PriorityField({ issue, editable, save }: FieldProps & { editable: boolean }) {
  const { name, kind } = priorities[issue.priority];
  const value = (
    <>
      <Glyph>
        <PriorityIcon priority={kind} />
      </Glyph>
      {name}
    </>
  );
  return (
    <Meta label="Priority">
      {editable ? (
        <Picker
          label="Priority"
          selectedKey={issue.priority}
          value={value}
          empty={issue.priority === "none"}
          onChange={(key) => void save({ priority: key as IssuePriority })}>
          {issuePriorities.map((key) => (
            <PickerItem
              key={key}
              id={key}
              textValue={priorities[key].name}>
              <Glyph>
                <PriorityIcon priority={priorities[key].kind} />
              </Glyph>
              {priorities[key].name}
            </PickerItem>
          ))}
        </Picker>
      ) : (
        <PickValue>{value}</PickValue>
      )}
    </Meta>
  );
}

function AssigneesValue({ assignees }: { assignees: MemberSummary[] }) {
  if (assignees.length === 0) {
    return (
      <>
        <Glyph>
          <Avatar />
        </Glyph>
        Unassigned
      </>
    );
  }
  return (
    <>
      <AvatarStack members={assignees} />
      <span className="sr-only">{memberNames(assignees)}</span>
    </>
  );
}

function AssigneesField({
  issue,
  members,
  editable,
  save,
}: FieldProps & { members: MemberSummary[]; editable: boolean }) {
  const errorId = useId();
  const [error, setError] = useState<string>();
  const selected = issue.assignees.map((member) => member.username);
  const value = <AssigneesValue assignees={issue.assignees} />;

  async function toggle(username: string) {
    const { fieldError } = await save({ assignees: toggled(selected, username) });
    setError(fieldError);
  }

  return (
    <Meta label="Assignees">
      {editable ? (
        <MultiPicker
          label="Assignees"
          selectedKeys={selected}
          value={value}
          empty={selected.length === 0}
          aria-describedby={error ? errorId : undefined}
          onToggle={(key) => void toggle(String(key))}
          search={{ label: "Filter members", placeholder: "Assign to…" }}>
          {assigneeOptions(members)}
        </MultiPicker>
      ) : (
        <PickValue>{value}</PickValue>
      )}
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </Meta>
  );
}

function startDraft({ description, descriptionVersion }: Issue): DescriptionDraft {
  return { text: description, startedFrom: description, version: descriptionVersion };
}

function Description({
  issue,
  members,
  editable,
  updateIssue,
}: {
  issue: Issue;
  members: MemberSummary[];
  editable: boolean;
  updateIssue: IssueActions["updateIssue"];
}) {
  const router = useRouter();
  const [draft, setDraft] = useState<DescriptionDraft>();
  const [reloading, setReloading] = useState(false);
  const editButton = useReturnFocus<HTMLButtonElement>(draft !== undefined);

  useEffect(() => {
    if (!reloading || issue.descriptionVersion === draft?.version) return;
    setDraft(startDraft(issue));
    setReloading(false);
  }, [reloading, issue, draft?.version]);

  function reload() {
    setReloading(true);
    router.refresh();
  }

  return (
    <IssueSection
      title="Description"
      action={
        editable &&
        !draft && (
          <Button
            ref={editButton}
            tone="ghost"
            size="sm"
            aria-label="Edit description"
            onClick={() => setDraft(startDraft(issue))}>
            Edit
          </Button>
        )
      }>
      {draft ? (
        <DescriptionEditor
          draft={draft}
          members={members}
          onChange={(text) => setDraft({ ...draft, text })}
          onDone={() => setDraft(undefined)}
          onReload={reload}
          save={(description, descriptionVersion) =>
            updateIssue({ id: issue.id, description, descriptionVersion })
          }
        />
      ) : issue.description ? (
        <Markdown
          source={issue.description}
          mentions={issue.mentions}
        />
      ) : (
        <IssueEmpty
          action={editable ? "Add one." : undefined}
          onAction={() => setDraft(startDraft(issue))}>
          No description yet.
        </IssueEmpty>
      )}
    </IssueSection>
  );
}

function LabelsField({
  issue,
  labels,
  projectKey,
  editable,
  save,
  createLabel,
}: FieldProps & {
  labels: Label[];
  projectKey: string;
  editable: boolean;
  createLabel: IssueActions["createLabel"];
}) {
  const router = useRouter();
  const toast = useToast();
  const errorId = useId();
  const [error, setError] = useState<string>();
  const selected = issue.labels.map((label) => label.id);
  const value =
    issue.labels.length > 0
      ? issue.labels.map((label) => (
          <LabelTag
            key={label.id}
            color={label.color}>
            {label.name}
          </LabelTag>
        ))
      : "None";

  async function saveLabels(labelIds: string[]) {
    const { fieldError, refusal } = await save({ labelIds });
    setError(fieldError);
    if (refusal?.kind === "notFound") router.refresh();
  }

  function existing(name: string) {
    return labels.find((label) => label.name.toLowerCase() === name.toLowerCase());
  }

  function createText(input: string) {
    const name = input.trim();
    return name && !existing(name) ? `Create label “${name}”` : undefined;
  }

  async function create(input: string) {
    const result = await createLabel({ key: projectKey, name: input.trim(), color: "gray" }).catch(
      () => undefined,
    );
    if (result?.ok) return saveLabels([...selected, result.data.id]);

    const fieldError = result?.error.kind === "invalid" ? result.error.fields?.name : undefined;
    if (fieldError) setError(fieldError);
    else toast(result ? result.error.message : couldNotSave);
  }

  return (
    <Meta label="Labels">
      {editable ? (
        <MultiPicker
          label="Labels"
          selectedKeys={selected}
          value={value}
          empty={issue.labels.length === 0}
          aria-describedby={error ? errorId : undefined}
          onToggle={(key) =>
            void saveLabels(
              selected.includes(String(key))
                ? selected.filter((id) => id !== key)
                : [...selected, String(key)],
            )
          }
          search={{ label: "Filter or create labels", placeholder: "Filter or create…" }}
          createText={createText}
          onCreate={(input) => void create(input)}
          emptyNote={labels.length === 0 ? "No labels in this project yet." : undefined}>
          {labels.map((label) => (
            <PickerItem
              key={label.id}
              id={label.id}
              textValue={label.name}>
              {label.name}
            </PickerItem>
          ))}
        </MultiPicker>
      ) : (
        <PickValue>{value}</PickValue>
      )}
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </Meta>
  );
}