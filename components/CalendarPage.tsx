"use client";

import { useMemo, useState } from "react";
import {
  Box, Button, Chip, IconButton, Paper, Stack, ToggleButton, ToggleButtonGroup, Typography,
} from "@mui/material";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import OutfitGrid from "@/components/OutfitGrid";
import { useWardrobe } from "@/context/WardrobeContext";
import type { Language, OOTD } from "@/lib/types";

type Mode = "month" | "week" | "day" | "task";

const localeMap: Record<Language, string> = { zh: "zh-TW", en: "en-US", fr: "fr-FR", ja: "ja-JP", ko: "ko-KR" };
const toKey = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const sameDay = (a: Date, b: Date) => toKey(a) === toKey(b);
const addDays = (date: Date, amount: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount);

export default function CalendarPage({ navigate }: { navigate: (path: string) => void }) {
  const { language, t, ootds, outfits, items } = useWardrobe();
  const [mode, setMode] = useState<Mode>("month");
  const [cursor, setCursor] = useState(() => new Date());
  const today = useMemo(() => new Date(), []);
  const locale = localeMap[language];
  const weekdayKeys = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
  const ootdMap = useMemo(() => new Map(ootds.map((entry) => [entry.date, entry])), [ootds]);
  const outfitMap = useMemo(() => new Map(outfits.map((entry) => [entry.id, entry])), [outfits]);
  const itemMap = useMemo(() => new Map(items.map((entry) => [entry.id, entry])), [items]);

  const move = (direction: -1 | 1) => {
    if (mode === "month") setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + direction, 1));
    if (mode === "week") setCursor(addDays(cursor, direction * 7));
    if (mode === "day") setCursor(addDays(cursor, direction));
  };

  const title = mode === "month"
    ? new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(cursor)
    : mode === "week"
      ? weekTitle(cursor, locale)
      : mode === "day"
        ? new Intl.DateTimeFormat(locale, { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(cursor)
        : t("taskView");

  const renderLook = (entry?: OOTD, compact = false) => {
    if (!entry) return null;
    const outfit = outfitMap.get(entry.outfitId);
    if (!outfit) return null;
    const lookItems = outfit.itemIds.map((id) => itemMap.get(id)).filter(Boolean) as typeof items;
    return (
      <Box className={compact ? "calendar-look compact" : "calendar-look"} onClick={() => navigate(`/edit-ootd/${entry.id}`)}>
        <OutfitGrid items={lookItems} layout={outfit.layout} />
        {!compact && <Typography variant="caption" className="calendar-look-name">{outfit.name}</Typography>}
      </Box>
    );
  };

  return (
    <Box className="page-shell calendar-page">
      <Box className="page-heading calendar-heading">
        <Box>
          <Typography className="eyebrow">OOTD / CALENDAR</Typography>
          <Typography variant="h1">{t("wardrobeCalendar")}</Typography>
          <Typography color="text.secondary" className="page-subtitle">{t("calendarSubtitle")}</Typography>
        </Box>
        <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={() => navigate("/add-ootd")}>{t("addOotd")}</Button>
      </Box>

      <Paper className="calendar-card" elevation={0}>
        <Stack className="calendar-controls" direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
          <ToggleButtonGroup exclusive value={mode} onChange={(_, next: Mode | null) => next && setMode(next)} size="small" aria-label="calendar view">
            {(["month", "week", "day", "task"] as Mode[]).map((entry) => <ToggleButton key={entry} value={entry}>{t(entry)}</ToggleButton>)}
          </ToggleButtonGroup>
          <Box sx={{ flex: 1 }} />
          <Stack direction="row" alignItems="center" spacing={1} className="calendar-traverse">
            {mode !== "task" && <>
              <IconButton aria-label={t("previous")} onClick={() => move(-1)}><ChevronLeftRoundedIcon /></IconButton>
              <Button color="inherit" onClick={() => setCursor(new Date())}>{t("today")}</Button>
              <IconButton aria-label={t("next")} onClick={() => move(1)}><ChevronRightRoundedIcon /></IconButton>
            </>}
            <Typography className="calendar-title">{title}</Typography>
          </Stack>
        </Stack>

        {mode === "month" && (
          <Box className="month-calendar">
            {weekdayKeys.map((key) => <Typography key={key} className="weekday-label">{t(key)}</Typography>)}
            {monthCells(cursor).map((date) => {
              const entry = ootdMap.get(toKey(date));
              const inMonth = date.getMonth() === cursor.getMonth();
              return (
                <Box key={toKey(date)} className={`calendar-day ${!inMonth ? "outside" : ""} ${sameDay(date, today) ? "today" : ""}`}>
                  <Box className="day-number-row">
                    <Typography className="day-number">{date.getDate()}</Typography>
                    {sameDay(date, today) && <span className="today-dot" />}
                  </Box>
                  {renderLook(entry, true)}
                </Box>
              );
            })}
          </Box>
        )}

        {mode === "week" && (
          <Box className="week-calendar">
            {weekDates(cursor).map((date) => {
              const entry = ootdMap.get(toKey(date));
              return (
                <Box key={toKey(date)} className={`week-day ${sameDay(date, today) ? "today" : ""}`}>
                  <Typography variant="caption">{new Intl.DateTimeFormat(locale, { weekday: "short" }).format(date)}</Typography>
                  <Typography className="week-date">{date.getDate()}</Typography>
                  {entry ? renderLook(entry) : <Typography className="empty-day-copy">{t("noOotd")}</Typography>}
                </Box>
              );
            })}
          </Box>
        )}

        {mode === "day" && (
          <Box className="day-view">
            <Box className={`day-view-date ${sameDay(cursor, today) ? "today" : ""}`}>
              <Typography className="day-view-number">{cursor.getDate()}</Typography>
              <Typography color="text.secondary">{new Intl.DateTimeFormat(locale, { weekday: "long", month: "long" }).format(cursor)}</Typography>
            </Box>
            <Box className="day-view-look">
              {ootdMap.get(toKey(cursor)) ? renderLook(ootdMap.get(toKey(cursor))) : (
                <Stack alignItems="center" spacing={2}><Typography color="text.secondary">{t("noOotd")}</Typography><Button onClick={() => navigate("/add-ootd")}>{t("addOotd")}</Button></Stack>
              )}
            </Box>
          </Box>
        )}

        {mode === "task" && (
          <Stack className="task-list" spacing={1.5}>
            {[...ootds].sort((a, b) => a.date.localeCompare(b.date)).map((entry) => {
              const outfit = outfitMap.get(entry.outfitId);
              if (!outfit) return null;
              const lookItems = outfit.itemIds.map((id) => itemMap.get(id)).filter(Boolean) as typeof items;
              return (
                <Paper key={entry.id} className="task-row" elevation={0}>
                  <Box className="task-date"><Typography variant="caption">{new Intl.DateTimeFormat(locale, { month: "short" }).format(new Date(`${entry.date}T12:00:00`))}</Typography><strong>{Number(entry.date.slice(-2))}</strong></Box>
                  <OutfitGrid items={lookItems} layout={outfit.layout} />
                  <Box className="task-copy"><Typography variant="h6">{outfit.name}</Typography><Typography variant="body2" color="text.secondary">{entry.note || `${outfit.itemIds.length} ${t("pieces")}`}</Typography></Box>
                  <Chip size="small" label={entry.date} />
                  <IconButton aria-label={t("edit")} onClick={() => navigate(`/edit-ootd/${entry.id}`)}><EditOutlinedIcon /></IconButton>
                </Paper>
              );
            })}
          </Stack>
        )}
      </Paper>
    </Box>
  );
}

function monthCells(cursor: Date) {
  const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
  const start = addDays(first, -first.getDay());
  return Array.from({ length: 42 }, (_, index) => addDays(start, index));
}

function weekDates(cursor: Date) {
  const start = addDays(cursor, -cursor.getDay());
  return Array.from({ length: 7 }, (_, index) => addDays(start, index));
}

function weekTitle(cursor: Date, locale: string) {
  const dates = weekDates(cursor);
  const format = new Intl.DateTimeFormat(locale, { month: "short", day: "numeric" });
  return `${format.format(dates[0])} – ${format.format(dates[6])}`;
}
