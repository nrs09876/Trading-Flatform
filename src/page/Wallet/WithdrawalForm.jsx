import React from "react";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Button } from "../../components/ui/button";
import { DialogClose } from "@/components/ui/dialog";

const WithdrawalForm = () => {
  const availableBalance = 4400.53;

  const [amount, setAmount] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const handleWithdraw = async () => {
    if (!amount) {
      alert("Please enter withdrawal amount");
      return;
    }

    if (Number(amount) > availableBalance) {
      alert("Insufficient balance");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      alert(`Withdrawal Request of ₹${amount} Submitted Successfully`);
      setLoading(false);
      setAmount("");
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex justify-center items-center">
      <div className="bg-[#0c1220] w-[420px] p-8 rounded-xl shadow-2xl text-white space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-semibold">Request Withdrawal</h1>
          <DialogClose asChild>
            <span className="cursor-pointer text-lg">✕</span>
          </DialogClose>
        </div>

        <div className="bg-[#121a2b] p-4 rounded-md flex justify-between items-center">
          <span className="text-gray-300">Available balance</span>
          <span className="font-semibold text-lg">
            ${availableBalance.toFixed(2)}
          </span>
        </div>

        <div>
          <Label className="pb-2 block text-gray-300">
            Enter withdrawal amount
          </Label>
          <Input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="py-6 text-lg bg-[#121a2b] border-gray-700 text-white"
            placeholder="$9999"
          />
        </div>

        <div>
          <Label className="pb-2 block text-gray-300">Transfer to</Label>

          <div className="flex items-center gap-4 border border-gray-700 bg-[#121a2b] p-4 rounded-md">
            <div className="bg-gray-200 p-2 rounded">
              <img
                className="h-8 w-8"
                src="https://cdn.pixabay.com/photo/2020/02/18/11/03/bank-4859142_1280.png"
                alt="Yes Bank"
              />
            </div>
            <div>
              <h2 className="font-semibold">Yes Bank</h2>
              <p className="text-sm text-gray-400">**********1965</p>
            </div>
          </div>
        </div>

        <Button
          onClick={handleWithdraw}
          disabled={loading}
          className="w-full py-6 text-lg bg-white text-black hover:bg-gray-200 disabled:opacity-50"
        >
          {loading ? "Processing..." : "Withdraw"}
        </Button>
      </div>
    </div>
  );
};

export default WithdrawalForm;
