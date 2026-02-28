export interface Emoji {
  symbol: string;
  label: string;
}

//includes "all" as well
export type emojiCategory = "Smileys" | "Gestures" | "Animals";

export const emojiData: Record<emojiCategory, Emoji[]> = {
  Smileys: [
    {
      symbol: "🤗",
      label: "Hugging Face",
    },
    {
      symbol: "😇",
      label: "Smiling Face with Halo",
    },
    {
      symbol: "😈",
      label: "Smiling Face with Horns",
    },
    {
      symbol: "😡",
      label: "Pouting Face",
    },
    {
      symbol: "😂",
      label: "Face with Tears of Joy",
    },
    {
      symbol: "🥳",
      label: "Face with Party Horn and Party Hat",
    },
    {
      symbol: "🤩",
      label: "Grinning Face with Star Eyes",
    },
    {
      symbol: "😍",
      label: "Smiling Face with Heart-Shaped Eyes",
    },
    {
      symbol: "🤔",
      label: "Thinking Face",
    },
    {
      symbol: "😬",
      label: "Grimacing Face",
    },
  ],
  Gestures: [
    {
      symbol: "👏",
      label: "Clapping Hands",
    },
    {
      symbol: "👌",
      label: "OK Hand",
    },
    {
      symbol: "🙏",
      label: "Folded Hands",
    },
    {
      symbol: "👍",
      label: "Thumbs Up",
    },
    {
      symbol: "✌️",
      label: "Victory Hand",
    },
    {
      symbol: "👋",
      label: "Waving Hand",
    },
    {
      symbol: "🤙",
      label: "Call Me Hand",
    },
    {
      symbol: "🤝",
      label: "Handshake",
    },
    {
      symbol: "🤟",
      label: "Love-You Gesture",
    },
    {
      symbol: "🤘",
      label: "Sign of the Horns",
    },
  ],
  Animals: [
    {
      symbol: "🐱",
      label: "Cat Face",
    },
    {
      symbol: "🐶",
      label: "Dog Face",
    },
    {
      symbol: "🐼",
      label: "Panda",
    },
    {
      symbol: "🐸",
      label: "Frog",
    },
    {
      symbol: "🦁",
      label: "Lion",
    },
    {
      symbol: "🦊",
      label: "Fox",
    },
    {
      symbol: "🐵",
      label: "Monkey Face",
    },
    {
      symbol: "🐨",
      label: "Koala",
    },
    {
      symbol: "🐭",
      label: "Mouse Face",
    },
    {
      symbol: "🐻",
      label: "Bear",
    },
  ],
};
