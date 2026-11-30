"use client";

import { Ellipsis, GripVertical, Lock, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { startTransition, useOptimistic, useState } from "react";
import {
  Button as AriaButton,
  type DropItem,
  DropIndicator,
  type DropTarget,
  GridList,
  GridListItem,
  type Key,
  ListLayout,
  type ListLayoutOptions,
  type TextDropItem,
  useDragAndDrop,
  Virtualizer,
} from "react-aria-components";
import { assignedTo } from "../../../../client/IssueCells";
import { priorities, statuses } from "../../../../client/issue-fields";
import { Link } from "../../../../components/leave-guard";
import { DelayedFallback } from "../../../../components/region/DelayedFallback";
import { useToast } from "../../../../components/toast";
import {
  AvatarStack,
  BoardCard,
  BoardCardSkeleton,
  BoardColumn,
  BoardDrop,
  BoardEmpty,
  Board as BoardLayout,
  BoardNotice,
  Button,
  buttonClass,
  LabelTag,
  Menu,
  MenuItem,
  MenuSubmenu,
  PriorityIcon,
  StatusIcon,
  Tag,
} from "../../../../components/ui/track-lite";
import {
  type ActionResult,
  type Board as BoardColumns,
  type BoardIssue,
  type BoardMove,
  type BoardPlace,
  type BoardStatusColumn,
  type IssueStatus,
  issueStatuses,
  type ProjectSummary,
} from "../../../../contract";
import { loadPage } from "../../../../lib/load-page";
import { NewIssueDialog, type NewIssueProps } from "./NewIssueDialog";

const labelsShown = 3;
const closedStatuses: IssueStatus[] = ["done", "canceled"];
const issueType = "application/x-tracklite-issue";
const cardLayout: ListLayoutOptions = { estimatedRowSize: 84, gap: 6, padding: 4, dropIndicatorThickness: 8 };

export type MoveIssue = (move: BoardMove) => Promise<ActionResult<null>>;

export type BoardProps = Omit<NewIssueProps, "onCreated"> & {
  admin: boolean;
  columns: BoardColumns;
  moveIssue: MoveIssue;
};

type Move = (id: string, status: IssueStatus, place: BoardPlace) => void;

export function Board({ project, admin, columns, moveIssue, ...newIssue }: BoardProps) {
  const [shown, showMoved] = useOptimistic(columns, placed);
  const [creatingIn, setCreatingIn] = useState<IssueStatus>();
  const toast = useToast();
  const router = useRouter();
  const archived = project.archivedAt !== null;

  function move(id: string, status: IssueStatus, place: BoardPlace) {
    startTransition(async () => {
      showMoved({ id, status, place });
      const result = await moveIssue({ id, status, place }).catch(() => undefined);
      if (result?.ok) return;

      toast(result ? result.error.message : `Couldn’t move ${id}`);
      if (result?.error.kind === "notFound") router.refresh();
    });
  }

  return (
    <>
      {archived && (
        <ArchivedNotice
          project={project}
          admin={admin}
        />
      )}
      <BoardLayout>
        {shown.map((column) => (
          <StatusColumn
            key={column.status}
            column={column}
            archived={archived}
            onMove={move}
            onCreate={() => setCreatingIn(column.status)}
          />
        ))}
      </BoardLayout>
      {creatingIn && (
        <NewIssueDialog
          project={project}
          {...newIssue}
          status={creatingIn}
          onCreated={(id) => loadPage(`/issue/${id}`)}
          onClose={() => setCreatingIn(undefined)}
        />
      )}
    </>
  );
}

function ArchivedNotice({ project, admin }: { project: ProjectSummary; admin: boolean }) {
  return (
    <BoardNotice
      icon={<Lock />}
      action={admin && <Link href={`/project/${project.key}/settings`}>Unarchive in settings</Link>}>
      {project.name} is archived. Everything is read-only.
    </BoardNotice>
  );
}

const placeholderCards: Record<IssueStatus, number[]> = {
  backlog: [1, 2, 3],
  in_progress: [1, 2, 3],
  in_review: [1, 2],
  done: [1, 2, 3],
  canceled: [1],
};

export function BoardLoading() {
  return (
    <BoardLayout>
      {issueStatuses.map((status) => (
        <BoardColumn
          key={status}
          label={statuses[status].name}
          icon={<ColumnIcon status={status} />}>
          <DelayedFallback>
            <section
              aria-busy="true"
              aria-label={`Loading ${statuses[status].name}`}
              className="grid gap-1.5">
              {placeholderCards[status].map((card) => (
                <BoardCardSkeleton key={card} />
              ))}
            </section>
          </DelayedFallback>
        </BoardColumn>
      ))}
    </BoardLayout>
  );
}

function ColumnIcon({ status }: { status: IssueStatus }) {
  return (
    <span
      aria-hidden="true"
      className="flex">
      <StatusIcon status={statuses[status].kind} />
    </span>
  );
}

function placed(board: BoardColumns, { id, status, place }: BoardMove): BoardColumns {
  const card = board.flatMap((column) => column.cards).find((each) => each.id === id);
  if (!card) return board;

  return board.map((column) => {
    const cards = column.cards.filter((each) => each.id !== id);
    if (column.status === status) cards.splice(insertionIndex(cards, place), 0, card);
    return { ...column, count: column.count + cards.length - column.cards.length, cards };
  });
}

function insertionIndex(cards: BoardIssue[], place: BoardPlace) {
  if (place === "bottom") return cards.length;
  if (place === "top") return 0;
  return cards.findIndex((each) => each.id === place.after) + 1;
}

type StatusColumnProps = {
  column: BoardStatusColumn;
  archived: boolean;
  onMove: Move;
  onCreate: () => void;
};

function draggedId(items: DropItem[]) {
  return (items[0] as TextDropItem).getText(issueType);
}

function placeAt(cards: BoardIssue[], id: string, target: DropTarget): BoardPlace {
  const others = cards.filter((card) => card.id !== id);
  const index = others.findIndex((card) => target.type === "item" && card.id === target.key);
  const above = target.type === "item" && target.dropPosition === "after" ? others[index] : others[index - 1];
  return above ? { after: above.id } : "top";
}

function StatusColumn({ column, archived, onMove, onCreate }: StatusColumnProps) {
  const { name } = statuses[column.status];
  const closed = closedStatuses.includes(column.status);
  const move = (id: string, place: BoardPlace) => onMove(id, column.status, place);
  const { dragAndDropHooks } = useDragAndDrop({
    getItems: (keys) => [...keys].map((key) => ({ [issueType]: String(key) })),
    acceptedDragTypes: [issueType],
    getDropOperation: () => "move",
    onReorder: ({ keys, target }) => {
      const id = String([...keys][0]);
      move(id, placeAt(column.cards, id, target));
    },
    onInsert: async ({ items, target }) => {
      const id = await draggedId(items);
      move(id, placeAt(column.cards, id, target));
    },
    onRootDrop: async ({ items }) => move(await draggedId(items), "top"),
    renderDropIndicator: (target) => (
      <DropIndicator
        target={target}
        className="h-full">
        {({ isDropTarget }) => isDropTarget && <BoardDrop />}
      </DropIndicator>
    ),
  });
  return (
    <BoardColumn
      label={name}
      count={column.count}
      icon={<ColumnIcon status={column.status} />}
      action={
        !archived &&
        !closed && (
          <Button
            tone="ghost"
            size="sm"
            icon
            aria-label={`New issue in ${name}`}
            onClick={onCreate}>
            <Plus className="size-4" />
          </Button>
        )
      }>
      <Virtualizer
        layout={ListLayout}
        layoutOptions={cardLayout}>
        <GridList
          aria-label={name}
          items={column.cards}
          keyboardNavigationBehavior="tab"
          dragAndDropHooks={archived ? undefined : dragAndDropHooks}
          renderEmptyState={({ isDropTarget }) =>
            isDropTarget ? (
              <BoardDrop />
            ) : (
              <EmptyColumn
                status={column.status}
                archived={archived}
                onCreate={onCreate}
              />
            )
          }
          className="relative -mx-1 min-h-0 flex-1 overflow-y-auto data-empty:[&_[role=gridcell]>*]:m-1">
          {(card) => (
            <GridListItem
              id={card.id}
              textValue={card.title}
              className="rounded-md outline-none data-focus-visible:shadow-focus">
              {({ isDragging }) => (
                <IssueCard
                  card={card}
                  status={column.status}
                  first={card.id === column.cards[0].id}
                  last={card.id === column.cards[column.cards.length - 1].id}
                  archived={archived}
                  dragging={isDragging}
                  onMove={onMove}
                />
              )}
            </GridListItem>
          )}
        </GridList>
      </Virtualizer>
    </BoardColumn>
  );
}

type EmptyColumnProps = { status: IssueStatus; archived: boolean; onCreate: () => void };

function EmptyColumn({ status, archived, onCreate }: EmptyColumnProps) {
  if (archived) return <BoardEmpty>No issues.</BoardEmpty>;
  if (closedStatuses.includes(status))
    return <BoardEmpty>Nothing moved here in the last 14 days.</BoardEmpty>;
  return (
    <BoardEmpty
      action="Create one."
      onAction={onCreate}>
      No issues yet.
    </BoardEmpty>
  );
}

type IssueCardProps = {
  card: BoardIssue;
  status: IssueStatus;
  first: boolean;
  last: boolean;
  archived: boolean;
  dragging?: boolean;
  onMove: Move;
};

function IssueCard({ card, status, first, last, archived, dragging, onMove }: IssueCardProps) {
  const priorityKind = priorities[card.priority].kind;
  const hiddenLabels = card.labels.slice(labelsShown);
  return (
    <BoardCard
      id={card.id}
      title={card.title}
      label={`${card.title}, ${assignedTo(card.assignees)}`}
      href={`/issue/${card.id}`}
      closed={closedStatuses.includes(status)}
      dragging={dragging}
      handle={
        !archived && (
          <AriaButton
            slot="drag"
            className={buttonClass({ tone: "ghost", size: "sm", icon: true })}>
            <GripVertical className="size-3.5" />
          </AriaButton>
        )
      }
      status={<StatusIcon status={statuses[status].kind} />}
      priority={card.priority !== "none" && <PriorityIcon priority={priorityKind} />}
      assignee={card.assignees.length > 0 && <AvatarStack members={card.assignees} />}
      foot={
        card.labels.length > 0 && (
          <>
            {card.labels.slice(0, labelsShown).map((label) => (
              <LabelTag
                key={label.id}
                color={label.color}>
                {label.name}
              </LabelTag>
            ))}
            {hiddenLabels.length > 0 && (
              <Tag
                title={hiddenLabels.map((label) => label.name).join(", ")}>{`+${hiddenLabels.length}`}</Tag>
            )}
          </>
        )
      }
      menu={
        !archived && (
          <MoveMenu
            id={card.id}
            status={status}
            first={first}
            last={last}
            onMove={onMove}
          />
        )
      }
    />
  );
}

type MoveMenuProps = { id: string; status: IssueStatus; first: boolean; last: boolean; onMove: Move };

function MoveMenu({ id, status, first, last, onMove }: MoveMenuProps) {
  function move(key: Key) {
    const place: BoardPlace = key === "bottom" ? "bottom" : "top";
    const target = key === "top" || key === "bottom" ? status : (key as IssueStatus);
    onMove(id, target, place);
  }

  return (
    <Menu
      label={`Actions for ${id}`}
      icon={<Ellipsis className="size-4" />}
      onAction={move}>
      <MenuSubmenu label="Move to">
        {issueStatuses.map((key) => (
          <MenuItem
            key={key}
            id={key}
            icon={
              <span aria-hidden="true">
                <StatusIcon status={statuses[key].kind} />
              </span>
            }
            checked={key === status}
            disabled={key === status}>
            {statuses[key].name}
          </MenuItem>
        ))}
      </MenuSubmenu>
      <MenuItem
        id="top"
        disabled={first}>
        Move to top
      </MenuItem>
      <MenuItem
        id="bottom"
        disabled={last}>
        Move to bottom
      </MenuItem>
    </Menu>
  );
}