import { useState, useCallback, useEffect } from "react";

function App() {
  // useState: stores the settings and the generated string
  const [length, setLength] = useState(12);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [randomString, setRandomString] = useState("");
  const [copied, setCopied] = useState(false);

  // useCallback: the generator function is only re-created
  // when length, includeNumbers or includeSymbols change
  const generateString = useCallback(() => {
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (includeNumbers) chars += "0123456789";
    if (includeSymbols) chars += "!@#$%^&*()_+-=[]{}~";

    let result = "";
    for (let i = 0; i < length; i++) {
      const index = Math.floor(Math.random() * chars.length);
      result += chars[index];
    }
    setRandomString(result);
    setCopied(false);
  }, [length, includeNumbers, includeSymbols]);

  // useEffect: makes a new string automatically
  // whenever any setting changes (and on first load)
  useEffect(() => {
    generateString();
  }, [generateString]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(randomString);
    setCopied(true);
  };

  return (
    <div className="min-h-screen bg-pink-100 flex justify-center items-start p-5">
      <div className="bg-white w-full max-w-lg p-6 rounded-3xl shadow-xl">
        <h1 className="text-3xl font-bold text-pink-600 mb-6 text-center">
          🔐 Random String Generator
        </h1>

        {/* Result box + copy button */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={randomString}
            readOnly
            className="flex-1 p-3 rounded-xl border-2 border-pink-200 text-lg font-mono text-gray-800 focus:outline-none"
          />
          <button
            onClick={copyToClipboard}
            className="bg-pink-600 hover:bg-pink-700 text-white px-4 rounded-xl"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>

        {/* Length slider */}
        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-1">
            Length: <span className="text-pink-600">{length}</span>
          </label>
          <input
            type="range"
            min="6"
            max="50"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full accent-pink-600 cursor-pointer"
          />
        </div>

        {/* Options */}
        <div className="flex gap-6 mb-6">
          <label className="flex items-center gap-2 text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={() => setIncludeNumbers((prev) => !prev)}
              className="w-4 h-4 accent-pink-600"
            />
            Numbers
          </label>
          <label className="flex items-center gap-2 text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              checked={includeSymbols}
              onChange={() => setIncludeSymbols((prev) => !prev)}
              className="w-4 h-4 accent-pink-600"
            />
            Symbols
          </label>
        </div>

        {/* Generate button */}
        <div className="text-center">
          <button
            onClick={generateString}
            className="bg-pink-600 hover:bg-pink-700 text-white text-lg px-8 py-3 rounded-full"
          >
            Generate New
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;