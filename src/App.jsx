import { useState } from "react";
import designData from "./data/design.json";

function App() {

  const [layout, setLayout] = useState(designData);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const headline =
    layout.nodes["text_1778486306230_8"];

  const product =
    layout.nodes["img_1778489515746_17"];

  const handleSend = () => {

    if (!message.trim()) return;

    const input = message.toLowerCase();

    let updated = structuredClone(layout);

    // headline smaller
    if (
      input.includes("headline smaller") ||
      input.includes("make headline smaller")
    ) {

      updated.nodes["text_1778486306230_8"]
        .style.visual.fontSize = 50;
    }

    // headline bigger
    if (
      input.includes("headline bigger") ||
      input.includes("make headline bigger")
    ) {

      updated.nodes["text_1778486306230_8"]
        .style.visual.fontSize = 100;
    }

    // headline top
    if (
      input.includes("headline top") ||
      input.includes("move headline top")
    ) {

      updated.nodes["text_1778486306230_8"]
        .y = 20;
    }

    // headline left
    if (
      input.includes("headline left")
    ) {

      updated.nodes["text_1778486306230_8"]
        .x = 20;
    }

    // product bigger
    if (
      input.includes("product bigger") ||
      input.includes("make product bigger")
    ) {

      updated.nodes["img_1778489515746_17"]
        .width = 900;
    }

    // convert 9:16
    if (
      input.includes("9:16")
    ) {

      updated.nodes["artboard_1778485662755_3"]
        .height = 1920;
    }

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: message,
      },
      {
        role: "assistant",
        content: "Layout updated successfully.",
      },
    ]);

    setLayout(updated);

    setMessage("");
  };

  return (

    <div className="h-screen flex bg-zinc-100">

      {/* LEFT SIDE */}
      <div className="w-1/2 p-6 border-r bg-white">

        <h1 className="text-3xl font-bold mb-6">
          Wireframe Preview
        </h1>

        <div className="relative w-full h-[700px] border rounded-xl overflow-hidden bg-zinc-900">

          {/* HEADLINE */}
          <div
            style={{
              position: "absolute",
              left: headline.x,
              top: headline.y,
              fontSize:
                headline.style.visual.fontSize,
              color: "white",
              width: 500,
              fontWeight: "bold",
            }}
          >
            {headline.data.content}
          </div>

          {/* PRODUCT */}
          <img
            src={product.data.sourceUrl}
            alt=""
            style={{
              position: "absolute",
              width: product.width,
              left: product.x,
              top: product.y,
            }}
          />

        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="w-1/2 flex flex-col bg-black text-white">

        <div className="p-6 border-b border-zinc-800">

          <h1 className="text-3xl font-bold">
            AI Layout Agent
          </h1>

          <p className="text-zinc-400 mt-2">
            Try prompts like:
          </p>

          <div className="mt-3 space-y-1 text-sm text-zinc-300">

            <p>• make headline smaller</p>
            <p>• make headline bigger</p>
            <p>• move headline top</p>
            <p>• make product bigger</p>
            <p>• convert to 9:16</p>

          </div>

        </div>

        {/* CHAT */}
        <div className="flex-1 overflow-auto p-6 space-y-4">

          {messages.map((msg, index) => (

            <div
              key={index}
              className={`max-w-[80%] p-4 rounded-xl ${
                msg.role === "user"
                  ? "bg-blue-500 ml-auto"
                  : "bg-zinc-800"
              }`}
            >
              {msg.content}
            </div>
          ))}

        </div>

        {/* JSON VIEWER */}
        <pre className="text-[10px] overflow-auto h-24 bg-zinc-900 p-3 rounded m-4">
          {JSON.stringify(layout, null, 2)}
        </pre>

        {/* INPUT */}
        <div className="p-4 border-t border-zinc-800 flex gap-3">

          <input
            type="text"
            placeholder="Type instruction..."
            className="flex-1 p-4 rounded-xl bg-white text-black outline-none"
            value={message}
            onChange={(e) =>
              setMessage(e.target.value)
            }
          />

          <button
            onClick={handleSend}
            className="bg-blue-500 px-6 rounded-xl"
          >
            Send
          </button>

        </div>

      </div>

    </div>
  );
}

export default App;