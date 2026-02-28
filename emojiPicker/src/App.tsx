import { useState } from "react";
import { EmojiPickerButton } from "./components/emojiPicker/emojiButton";

function App() {
  const [textInput, setTextInput] = useState("");

  return (
    <div>
      <h1 className="p-2">Emoji Picker</h1>
      <div className="flex items-center p-1">
        <input
          className="w-full md:w-100 lg:w-150 "
          placeholder="Text Input"
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
        ></input>
        <EmojiPickerButton setTextInput={setTextInput}></EmojiPickerButton>
      </div>
    </div>
  );
}

export default App;
