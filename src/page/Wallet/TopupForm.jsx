import React from "react";
import { Input } from "../../components/ui/input";
import { RadioGroup, RadioGroupItem } from "../../components/ui/radio-group";
import { Label } from "../../components/ui/label";
import { Button } from "../../components/ui/button";

const TopupForm = () => {
  const [amount, setAmount] = React.useState("");
  const [paymentMethod, setPaymentMethod] = React.useState("RAZORPAY");

  const handleSubmit = () => {
    if (!amount) {
      alert("Please enter amount");
      return;
    }

    alert(`Adding ₹${amount} via ${paymentMethod}`);
  };

  return (
    <div className="pt-10 space-y-6 max-w-md mx-auto">
      <div>
        <h1 className="pb-2 font-semibold">Enter Amount</h1>
        <Input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="py-6 text-lg"
          placeholder="₹9999"
        />
      </div>

      <div>
        <h1 className="pb-2 font-semibold">Select Payment Method</h1>

        <RadioGroup
          value={paymentMethod}
          onValueChange={setPaymentMethod}
          className="flex flex-row gap-6"
        >
          <div className="flex items-center gap-3 border p-4 rounded-md w-40 justify-center cursor-pointer">
            <RadioGroupItem value="RAZORPAY" id="r1" />
            <Label htmlFor="r1">
              <img
                className="h-8"
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Razorpay_logo.svg/1200px-Razorpay_logo.svg.png"
                alt="Razorpay"
              />
            </Label>
          </div>

          <div className="flex items-center gap-3 border p-4 rounded-md w-40 justify-center cursor-pointer">
            <RadioGroupItem value="STRIPE" id="r2" />
            <Label htmlFor="r2">
              <img
                className="h-8"
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Stripe_Logo%2C_revised_2016.svg/768px-Stripe_Logo%2C_revised_2016.svg.png"
                alt="Stripe"
              />
            </Label>
          </div>
        </RadioGroup>
      </div>

      <Button onClick={handleSubmit} className="w-full py-6 text-lg">
        Add Money
      </Button>
    </div>
  );
};

export default TopupForm;
