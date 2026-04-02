import React from "react";
import { Button } from "@/components/ui/button";
import AssetTable from "./AssetTable";
import StockChart from "./StockChart";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { DotIcon, Cross1Icon } from "@radix-ui/react-icons";
import { MessageCircle } from "lucide-react";

const Home = () => {
  const [category, setCategory] = React.useState("all");
  const [openChat, setOpenChat] = React.useState(false);
  const [messages, setMessages] = React.useState([
    {
      text: "Hi Naresh 👋 Ask me crypto related questions.",
      sender: "bot",
    },
  ]);
  const [input, setInput] = React.useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    // User message (right side)
    const userMessage = { text: input, sender: "user" };

    setMessages((prev) => [...prev, userMessage]);

    // Bot reply logic (simple demo)
    setTimeout(() => {
      const botReply = {
        text: getBotReply(input),
        sender: "bot",
      };
      setMessages((prev) => [...prev, botReply]);
    }, 800);

    setInput("");
  };

  const getBotReply = (msg) => {
    const text = msg.toLowerCase();

    if (text.includes("eth"))
      return "Current ETH price is around $3,500 (demo data).";
    if (text.includes("btc"))
      return "Bitcoin price is around $60,000 (demo data).";
    if (text.includes("market cap"))
      return "Crypto total market cap is around $2 Trillion (demo data).";

    return "Sorry, I can answer crypto related questions only.";
  };

  return (
    <div className="relative">
      <div className="lg:flex">
        <div className="lg:w-[50%] lg:border-r">
          <div className="p-3 flex items-center gap-4">
            <Button
              onClick={() => setCategory("all")}
              variant={category === "all" ? "default" : "outline"}
              className="rounded-full"
            >
              All
            </Button>
            <Button
              onClick={() => setCategory("top50")}
              variant={category === "top50" ? "default" : "outline"}
              className="rounded-full"
            >
              Top 50
            </Button>
          </div>
          <AssetTable />
        </div>

        <div className="hidden lg:block lg:w-[50%] p-5">
          <StockChart />
          <div className="flex gap-5 items-center">
            <Avatar>
              <AvatarImage src="https://images.pexels.com/photos/315788/pexels-photo-315788.jpeg" />
            </Avatar>
            <div>
              <div className="flex items-center gap-2">
                <p>ETH</p>
                <DotIcon className="text-gray-400" />
                <p className="text-gray-400">Ethereum</p>
              </div>
              <div className="flex items-end gap-2">
                <p className="text-xl font-bold">5464</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Section */}
      <section className="absolute bottom-5 left-5 z-40 flex flex-col items-start gap-2">
        {openChat && (
          <div className="rounded-md w-[22rem] h-[70vh] bg-slate-900 flex flex-col shadow-xl">
            {/* Header */}
            <div className="flex justify-between items-center border-b border-slate-700 px-4 h-[10%] text-white">
              <p className="font-semibold">Chat Bot</p>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setOpenChat(false)}
              >
                <Cross1Icon />
              </Button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 text-sm">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`px-4 py-2 rounded-lg max-w-[75%] text-white ${
                      msg.sender === "user" ? "bg-blue-600" : "bg-slate-800"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-slate-700 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type a message..."
                className="flex-1 px-3 py-2 rounded-md bg-slate-800 text-white outline-none"
              />
              <Button onClick={handleSend}>Send</Button>
            </div>
          </div>
        )}

        {/* Toggle Button */}
        <Button
          onClick={() => setOpenChat(!openChat)}
          className="w-[10rem] h-[3rem] gap-2"
        >
          <MessageCircle size={20} />
          Chat Bot
        </Button>
      </section>
    </div>
  );
};

export default Home;
