import React from "react";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Button } from "../../components/ui/button";

const TransferForm = () => {
  const [amount, setAmount] = React.useState("");
  const [walletId, setWalletId] = React.useState("");
  const [purpose, setPurpose] = React.useState("");

  const handleSubmit = () => {
    if (!amount || !walletId) {
      alert("Please fill all required fields");
      return;
    }

    alert(
      `Transferring ₹${amount} to Wallet ID: ${walletId}\nPurpose: ${purpose}`,
    );
  };

  return (
    <div className="pt-10 space-y-6 max-w-md mx-auto bg-[#0c1220] p-8 rounded-xl shadow-xl text-white">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold">Transfer To Other Wallet</h1>
        <span className="cursor-pointer text-lg">✕</span>
      </div>

      <div>
        <Label className="pb-2 block text-gray-300">Enter Amount</Label>
        <Input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="py-6 text-lg bg-[#121a2b] border-gray-700 text-white"
          placeholder="₹9999"
        />
      </div>

      <div>
        <Label className="pb-2 block text-gray-300">Enter Wallet ID</Label>
        <Input
          type="text"
          value={walletId}
          onChange={(e) => setWalletId(e.target.value)}
          className="py-6 text-lg bg-[#121a2b] border-gray-700 text-white"
          placeholder="#ADFE34456"
        />
      </div>

      <div>
        <Label className="pb-2 block text-gray-300">Purpose</Label>
        <Input
          type="text"
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          className="py-6 text-lg bg-[#121a2b] border-gray-700 text-white"
          placeholder="Gift for your friend..."
        />
      </div>

      <Button
        onClick={handleSubmit}
        className="w-full py-6 text-lg bg-white text-black hover:bg-gray-200"
      >
        Send
      </Button>
    </div>
  );
};

export default TransferForm;
