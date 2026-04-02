import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Dot } from "lucide-react";

const TreadingForm = () => {
  const [orderType, setOrderType] = useState("BUY");

  const handleChange = (e) => {
    console.log(e.target.value);
  };

  return (
    <div className="space-y-10 p-5">
      <div className="flex gap-4 items-center justify-between">
        <Input
          className="py-7 focus:outline-none"
          placeholder="Enter Amount..."
          onChange={handleChange}
          type="number"
          name="amount"
        />

        <p className="border text-2xl flex justify-center items-center w-36 h-14 rounded-md">
          4563
        </p>
      </div>

      {false && (
        <h1 className="text-red-600 text-center pt-4">
          Insufficient wallet balance to buy
        </h1>
      )}

      <div className="flex gap-5 items-center">
        <Avatar>
          <AvatarImage
            src="https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png"
            alt="Bitcoin Logo"
          />
          <AvatarFallback>BTC</AvatarFallback>
        </Avatar>

        <div>
          <div className="flex items-center gap-2">
            <p className="font-semibold">BTC</p>
            <Dot size={16} className="text-gray-400" />
            <p className="text-gray-400">Bitcoin</p>
          </div>

          <div className="flex items-end gap-2">
            <p className="text-xl font-bold">$6,554</p>
            <p className="text-red-600 text-sm">
              <span>-0.29%</span>
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p>Order Type</p>
        <p>Market Order</p>
      </div>

      <div className="flex items-center justify-between">
        <p>{orderType === "BUY" ? "Available Cash" : "Available Quantity"}</p>
        <p>{orderType === "BUY" ? 10000 : 24.05}</p>
      </div>

      <div>
        <Button
          className={`w-full py-6 ${
            orderType === "SELL" ? "bg-red-600 text-white" : ""
          }`}
        >
          {orderType}
        </Button>

        <Button
          variant="link"
          className="w-full mt-5 text-xl"
          onClick={() => setOrderType(orderType === "BUY" ? "SELL" : "BUY")}
        >
          {orderType === "BUY" ? "or Sell" : "or Buy"}
        </Button>
      </div>
    </div>
  );
};

export default TreadingForm;
