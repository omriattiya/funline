"use client";

import { useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SmilePlus, X, Search } from "lucide-react";

const EMOJI_CATEGORIES: { label: string; emojis: string[] }[] = [
  {
    label: "Smileys",
    emojis: ["😀", "😃", "😄", "😁", "😆", "😅", "🤣", "😂", "🙂", "😊", "😇", "🥰", "😍", "🤩", "😘", "😎", "🤓", "🧐", "😏", "😱", "🤯", "🥳", "🤠", "😈"],
  },
  {
    label: "Gestures",
    emojis: ["👍", "👎", "👏", "🙌", "🤝", "✌️", "🤞", "🤟", "🤘", "💪", "🙏", "✍️", "🫶", "👋", "🖐️", "✋", "👆", "👇", "👈", "👉"],
  },
  {
    label: "Objects",
    emojis: ["💡", "🔑", "🔒", "📌", "📎", "📝", "📊", "📈", "📅", "📆", "🗓️", "📋", "📂", "📁", "💼", "🎒", "🛠️", "⚙️", "🔧", "🔨", "💻", "🖥️", "📱", "⌨️"],
  },
  {
    label: "Symbols",
    emojis: ["⭐", "🌟", "✨", "💫", "🔥", "💥", "❤️", "🧡", "💛", "💚", "💙", "💜", "🤎", "🖤", "🤍", "💯", "✅", "❌", "⚠️", "🏆", "🎯", "🚀", "⚡", "🎉"],
  },
  {
    label: "Nature",
    emojis: ["🌍", "🌎", "🌏", "🌞", "🌙", "⛅", "🌈", "🌸", "🌺", "🌻", "🌿", "🍀", "🍁", "🌲", "🌴", "🏔️", "🌊", "🐱", "🐶", "🦋"],
  },
  {
    label: "Travel",
    emojis: ["🚗", "🚕", "🚌", "🚀", "✈️", "🚢", "🚂", "🚲", "🏠", "🏢", "🏛️", "🏗️", "🌉", "🗽", "🗼", "🏰", "🎡", "🎢", "🎪", "🗺️"],
  },
  {
    label: "Food",
    emojis: ["🍕", "🍔", "🌮", "🍟", "🍿", "🥤", "☕", "🍷", "🍰", "🎂", "🍩", "🍪", "🍫", "🍬", "🍭", "🍎", "🍌", "🍇", "🥑", "🌽"],
  },
  {
    label: "Activities",
    emojis: ["⚽", "🏀", "🏈", "🎾", "🎮", "🎲", "🎭", "🎨", "🎵", "🎶", "🎤", "🎧", "🎬", "📷", "📸", "🎹", "🥁", "🎻", "🏆", "🥇"],
  },
];

type Props = {
  value?: string;
  onChange: (emoji: string) => void;
};

export default function EmojiPicker({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const allEmojis = EMOJI_CATEGORIES.flatMap((c) => c.emojis);
  const filtered = search
    ? allEmojis.filter((e) => e.includes(search))
    : null;

  const handleSelect = (emoji: string) => {
    onChange(emoji);
    setOpen(false);
    setSearch("");
  };

  const handleClear = () => {
    onChange("");
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            size="sm"
            className="h-8 w-full justify-start gap-2 rounded-lg mt-1 font-normal"
          />
        }
      >
        {value ? (
          <>
            <span className="text-lg leading-none">{value}</span>
            <span className="text-xs text-muted-foreground">Change emoji</span>
          </>
        ) : (
          <>
            <SmilePlus className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Pick an emoji</span>
          </>
        )}
      </PopoverTrigger>
      <PopoverContent side="right" align="start" sideOffset={8} className="w-72 p-0">
        <div className="p-2 border-b border-border/50">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search emojis..."
              className="h-8 text-sm pl-7 rounded-lg"
              autoFocus
            />
          </div>
        </div>
        <ScrollArea className="h-56">
          <div className="p-2">
            {filtered ? (
              <div className="grid grid-cols-8 gap-0.5">
                {filtered.length === 0 && (
                  <p className="col-span-8 text-xs text-muted-foreground text-center py-4">
                    No emojis found
                  </p>
                )}
                {filtered.map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => handleSelect(emoji)}
                    className="w-8 h-8 flex items-center justify-center rounded-lg text-lg hover:bg-accent transition-colors"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            ) : (
              EMOJI_CATEGORIES.map((cat) => (
                <div key={cat.label} className="mb-3 last:mb-0">
                  <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-1 mb-1">
                    {cat.label}
                  </p>
                  <div className="grid grid-cols-8 gap-0.5">
                    {cat.emojis.map((emoji) => (
                      <button
                        key={emoji}
                        onClick={() => handleSelect(emoji)}
                        className={`w-8 h-8 flex items-center justify-center rounded-lg text-lg hover:bg-accent transition-colors ${
                          value === emoji ? "bg-primary/10 ring-1 ring-primary/30" : ""
                        }`}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
        {value && (
          <div className="border-t border-border/50 p-2">
            <Button
              variant="ghost"
              size="sm"
              className="w-full gap-1.5 text-xs text-muted-foreground hover:text-destructive"
              onClick={handleClear}
            >
              <X className="w-3 h-3" />
              Remove emoji
            </Button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
