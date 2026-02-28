import { useState, type Dispatch, type SetStateAction } from "react";
import type { Emoji, emojiCategory } from "./emojiData";

interface TabButtonsProps {
  emojiData: Record<emojiCategory, Emoji[]>;
  setTextInput: Dispatch<SetStateAction<string>>;
}

export default function EmojiSelection({
  emojiData,
  setTextInput,
}: TabButtonsProps) {
  //Emoji list-related
  const [activeTab, setActiveTab] = useState<emojiCategory | "All">("All");

  return (
    <div className="flex flex-col justify-stretch">
      <div className="flex list-none">
        <li
          className={`
    flex-1 cursor-pointer p-2 text-center rounded-t-lg transition-colors
    ${
      activeTab == "All"
        ? "border-t-2 border-x-2 border-accent bg-primary/70 text-primary-foreground"
        : "border-b-2 border-transparent text-primary-foreground hover:text-slate-200"
    }
      `}
          key="All"
          onClick={() => {
            setActiveTab("All");
          }}
        >
          {"All"}
        </li>
        {Object.entries(emojiData).map(([category]) => (
          <li
            className={`
    flex-1 cursor-pointer p-2 text-center rounded-t-lg transition-colors
    
    ${
      activeTab == category
        ? "border-t-2 border-x-2 border-accent bg-primary/70 text-primary-foreground"
        : "border-b-2 border-transparent text-primary-foreground hover:text-slate-200"
    }
        `}
            key={category}
            onClick={() => {
              setActiveTab(category as emojiCategory);
            }}
          >
            {category}
          </li>
        ))}
      </div>
      <TabContent
        emojiList={
          activeTab == "All"
            ? Object.values(emojiData).flat()
            : emojiData[activeTab]
        }
        setTextInput={setTextInput}
      />
    </div>
  );
}

interface TabContentProps {
  emojiList: Emoji[];
  setTextInput: Dispatch<SetStateAction<string>>;
}

function TabContent({ emojiList, setTextInput }: TabContentProps) {
  const [search, setSearch] = useState<string>("");

  return (
    <div className="bg-primary/70 flex flex-col  p-2 gap-2 text-base shadow">
      <input
        className="text-sm! h-5 min-w-0 rounded-sm! px-1.5! border-secondary/20 shadow shadow-black/10"
        placeholder="Search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      ></input>
      <div className="grid grid-cols-5 justify-items-center items-center gap-2 p-2 rounded-[5px] max-h-25 overflow-y-auto">
        {emojiList
          .filter((emoji) =>
            emoji.label.toLowerCase().includes(search.toLowerCase()),
          )
          .map((emoji) => (
            <div key={emoji.label}>
              <button
                key={emoji.symbol}
                className="cursor-pointer hover:bg-gray-700! transition-all bg-transparent!"
                onClick={() => setTextInput((prev) => prev + emoji.symbol)}
              >
                {emoji.symbol}
              </button>
            </div>
          ))}
      </div>
    </div>
  );
}
