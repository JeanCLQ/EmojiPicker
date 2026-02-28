import { emojiData } from "./emojiData";
import EmojiSelection from "./emojiContent";

import {
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";

interface EmojiPickerProps {
  setTextInput: Dispatch<SetStateAction<string>>;
}

export function EmojiPickerButton({ setTextInput }: EmojiPickerProps) {
  //Overlay-related
  const [isOpen, setIsOpen] = useState(false);
  const toggleOverlay = () => {
    setIsOpen(!isOpen);
  };
  const overlayRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        overlayRef.current &&
        !overlayRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="flex justify-center p-2">
      <div className="relative inline-block w-fit">
        <button
          className="p-2 text-sm rounded-md md:px-5 md:py-2.5 md:text-base md:rounded-lg 
  lg:px-8 lg:py-4 lg:text-xl lg:rounded-xl"
          ref={buttonRef}
          onClick={toggleOverlay}
        >
          Emoji
        </button>

        {isOpen && (
          <div
            className="absolute top-full right-0 w-max min-w-50 m-3 z-10 rounded-[5px] bg-secondary/70 shadow-md"
            ref={overlayRef}
          >
            <div className="bg-secondary/70 text-white 3 rounded-[5px]">
              <EmojiSelection
                emojiData={emojiData}
                setTextInput={setTextInput}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
