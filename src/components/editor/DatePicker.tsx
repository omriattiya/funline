"use client";

import { useState, useMemo } from "react";
import { format, parse, isValid } from "date-fns";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CalendarDays, Type, X } from "lucide-react";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

function tryParseDate(value: string): Date | null {
  if (!value) return null;
  const formats = [
    "MMM d, yyyy",
    "MMM yyyy",
    "MMMM d, yyyy",
    "MMMM yyyy",
    "yyyy-MM-dd",
    "MM/dd/yyyy",
    "dd/MM/yyyy",
  ];
  for (const fmt of formats) {
    const d = parse(value, fmt, new Date());
    if (isValid(d)) return d;
  }
  const d = new Date(value);
  return isValid(d) ? d : null;
}

export default function DatePicker({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [freeText, setFreeText] = useState(false);

  const parsedDate = useMemo(() => tryParseDate(value), [value]);

  const handleCalendarSelect = (date: Date | undefined) => {
    if (date) {
      onChange(format(date, "MMM d, yyyy"));
    }
    setOpen(false);
  };

  const handleClear = () => {
    onChange("");
    setOpen(false);
  };

  if (freeText) {
    return (
      <div className="flex gap-1.5 mt-1">
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-8 text-sm rounded-lg flex-1"
          placeholder="e.g. 3000 BC, Monday"
        />
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 flex-shrink-0 rounded-lg"
          onClick={() => setFreeText(false)}
          title="Switch to calendar"
        >
          <CalendarDays className="w-3.5 h-3.5" />
        </Button>
      </div>
    );
  }

  return (
    <div className="flex gap-1.5 mt-1">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              variant="outline"
              size="sm"
              className="h-8 flex-1 justify-start gap-2 rounded-lg font-normal"
            />
          }
        >
          <CalendarDays className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
          {value ? (
            <span className="text-sm truncate">{value}</span>
          ) : (
            <span className="text-sm text-muted-foreground">Pick a date</span>
          )}
          {value && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleClear();
              }}
              className="ml-auto text-muted-foreground/50 hover:text-destructive"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </PopoverTrigger>
        <PopoverContent side="right" align="start" sideOffset={8} className="w-auto p-0">
          <Calendar
            mode="single"
            selected={parsedDate ?? undefined}
            onSelect={handleCalendarSelect}
            defaultMonth={parsedDate ?? new Date()}
            captionLayout="dropdown"
          />
        </PopoverContent>
      </Popover>
      <Button
        variant="outline"
        size="icon"
        className="h-8 w-8 flex-shrink-0 rounded-lg"
        onClick={() => setFreeText(true)}
        title="Switch to free text"
      >
        <Type className="w-3.5 h-3.5" />
      </Button>
    </div>
  );
}
