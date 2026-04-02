import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "../../components/ui/button";

import { Badge } from "../../components/ui/badge";
import AccountVarificationForm from "./AccountVarificationForm";

import { BadgeCheck } from "lucide-react";

const Profile = () => {
  const handleEnabledTwoStepVerification = () => {
    console.log(" Two Step Verification");
  };
  return (
    <div className="flex justify-center mb-5">
      <div className="pt-10 w-full lg:w-[60%]">
        {" "}
        <Card>
          <CardHeader className="pb-9">
            <CardTitle className="text-2xl">Your Information</CardTitle>
          </CardHeader>

          <CardContent>
            <div className="lg:flex gap-32">
              <div className="space-y-7">
                <div className="flex">
                  <p className="w-[9rem]">Email :</p>
                  <p className="text-gray-500">codewithnrs@gmail.com</p>
                </div>

                <div className="flex">
                  <p className="w-[9rem]">Full Name :</p>
                  <p className="text-gray-500">Code With NRS</p>
                </div>

                <div className="flex">
                  <p className="w-[9rem]">Date Of Birth :</p>
                  <p className="text-gray-500">15th June 1990</p>
                </div>

                <div className="flex">
                  <p className="w-[9rem]">Nationality :</p>
                  <p className="text-gray-500">Indian</p>
                </div>
              </div>

              <div className="space-y-7">
                <div className="flex">
                  <p className="w-[9rem]">Address :</p>
                  <p className="text-gray-500">
                    123 Main Street, City, Country
                  </p>
                </div>

                <div className="flex">
                  <p className="w-[9rem]">City :</p>
                  <p className="text-gray-500">Noida</p>
                </div>

                <div className="flex">
                  <p className="w-[9rem]">Postcode :</p>
                  <p className="text-gray-500">201301</p>
                </div>

                <div className="flex">
                  <p className="w-[9rem]">Country :</p>
                  <p className="text-gray-500">India</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        {/* 2 Step Verification Card */}
        <div className="mt-6">
          <Card>
            <CardHeader className="pb-7">
              <div className="flex items-center gap-3">
                <CardTitle>2 Step Verification</CardTitle>

                {true ? (
                  <Badge className="flex items-center gap-1 text-white bg-green-600">
                    <BadgeCheck size={16} />
                    <span>Enabled</span>
                  </Badge>
                ) : (
                  <Badge className="bg-red-500 text-white">Disabled</Badge>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div>
                <Dialog>
                  <DialogTrigger>
                    <Button>Enabled Two Step Verification</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Verify your account</DialogTitle>
                      <AccountVarificationForm
                        handleSubmit={handleEnabledTwoStepVerification}
                      />
                    </DialogHeader>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;
