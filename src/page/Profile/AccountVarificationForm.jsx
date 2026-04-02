import React, { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";

import { Button } from "../../components/ui/button";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

const AccountVerificationForm = () => {
  const [value, setValue] = useState("");

  const handleSubmit = () => {
    if (value.length !== 6) {
      alert("Please enter 6 digit OTP");
      return;
    }

    console.log("Entered OTP:", value);
    alert("OTP Submitted Successfully");
  };

  return (
    <div className="flex justify-center">
      <div className="space-y-5 mt-10 w-full max-w-md">
        <div className="flex justify-between items-center">
          <div>
            <p className="font-medium">Email :</p>
            <p className="text-gray-500">codewithnrs@gmail.com</p>
          </div>

          <Dialog>
            <DialogTrigger asChild>
              <Button>Send OTP</Button>
            </DialogTrigger>

            <DialogContent>
              <DialogHeader>
                <DialogTitle className="text-center">Enter OTP</DialogTitle>
              </DialogHeader>

              <div className="py-6 flex flex-col gap-6 items-center">
                <InputOTP
                  value={value}
                  onChange={(val) => setValue(val)}
                  maxLength={6}
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>

                <DialogClose asChild>
                  <Button onClick={handleSubmit} className="w-[10rem]">
                    Submit
                  </Button>
                </DialogClose>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
};

export default AccountVerificationForm;
