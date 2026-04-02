import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import {
  Wallet as WalletIcon,
  Copy,
  RefreshCcw,
  Upload,
  Shuffle,
} from "lucide-react";

import TopupForm from "./TopupForm";
import WithdrawalForm from "./WithdrawalForm";
import TransferForm from "./TransferForm";

const Wallet = () => {
  const walletId = "#A475Ed";
  const balance = 2000.0;

  const handleCopy = () => {
    navigator.clipboard.writeText(walletId);
    alert("Wallet ID Copied!");
  };

  const transactions = Array(10).fill({
    title: "Buy Asset",
    date: "2026-02-20",
    amount: 120.0,
  });

  return (
    <div className="flex flex-col items-center">
      <div className="pt-10 w-full lg:w-[60%]">
        <Card>
          {/* Header */}
          <CardHeader className="pb-9">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-5">
                <WalletIcon size={30} />

                <div>
                  <CardTitle className="text-2xl">My Wallet</CardTitle>

                  <div className="flex items-center gap-2">
                    <p className="text-gray-400 text-sm">{walletId}</p>

                    <Copy
                      size={16}
                      onClick={handleCopy}
                      className="cursor-pointer hover:text-slate-300"
                    />
                  </div>
                </div>
              </div>

              <RefreshCcw className="w-6 h-6 cursor-pointer hover:text-gray-400" />
            </div>
          </CardHeader>

          <CardContent>
            <div className="flex flex-col gap-2">
              <span className="text-2xl font-semibold">
                ${balance.toFixed(2)}
              </span>
            </div>

            <div className="flex gap-7 mt-8 flex-wrap">
              {/* Add Money */}
              <Dialog>
                <DialogTrigger asChild>
                  <div className="h-24 w-24 hover:text-gray-400 cursor-pointer flex flex-col items-center justify-center rounded-md shadow-md">
                    <Upload />
                    <span className="text-sm mt-2">Add Money</span>
                  </div>
                </DialogTrigger>

                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Top Up Your Wallet</DialogTitle>
                  </DialogHeader>
                  <TopupForm />
                </DialogContent>
              </Dialog>

              {/* Withdrawal */}
              <Dialog>
                <DialogTrigger asChild>
                  <div className="h-24 w-24 hover:text-gray-400 cursor-pointer flex flex-col items-center justify-center rounded-md shadow-md">
                    <Upload />
                    <span className="text-sm mt-2">Withdrawal</span>
                  </div>
                </DialogTrigger>

                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Request Withdrawal</DialogTitle>
                  </DialogHeader>
                  <WithdrawalForm />
                </DialogContent>
              </Dialog>

              {/* Transfer */}
              <Dialog>
                <DialogTrigger asChild>
                  <div className="h-24 w-24 hover:text-gray-400 cursor-pointer flex flex-col items-center justify-center rounded-md shadow-md">
                    <Shuffle />
                    <span className="text-sm mt-2">Transfer</span>
                  </div>
                </DialogTrigger>

                <DialogContent>
                  <DialogHeader>
                    <DialogTitle className="text-center text-xl">
                      Transfer To Other Wallet
                    </DialogTitle>
                  </DialogHeader>
                  <TransferForm />
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>

        {/* History Section */}
        <div className="py-5 pt-10">
          <div className="flex gap-2 items-center pb-5">
            <h1 className="text-2xl font-semibold">History</h1>
            <RefreshCcw className="w-7 h-7 cursor-pointer hover:text-gray-400" />
          </div>
        </div>

        <div className="space-y-5">
          {transactions.map((item, index) => (
            <Card
              key={index}
              className="px-5 flex justify-between items-center p-2"
            >
              <div className="flex items-center gap-5">
                <Avatar>
                  <AvatarFallback>
                    <Shuffle />
                  </AvatarFallback>
                </Avatar>

                <div className="space-y-1">
                  <h1>{item.title}</h1>
                  <p className="text-sm text-gray-500">{item.date}</p>
                </div>
              </div>

              <div>
                <p className="text-green-500 font-semibold">
                  ${item.amount.toFixed(2)}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wallet;
