import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Dot } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { BookmarkFilledIcon } from "@radix-ui/react-icons";
import TreadingForm from "./TreadingForm";
import StockChart from "../Home/StockChart";

const StockDetails = () => {
  return (
    <div className="p-5 mt-5">
      <div className="flex justify-between items-center">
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
                <span>-1319049822.578 </span>
                <span>(-0.29%)</span>
              </p>
            </div>
          </div>
        </div>
        <div className="flex iyems-center gap-4">
          <Button>
            {true ? (
              <BookmarkFilledIcon className="h-6 w-6" />
            ) : (
              <BookmartIcon className="h-6 w-6" />
            )}
          </Button>
          <Dialog>
            <DialogTrigger>
              <Button Size="lg">Tread</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>How Much Do you want to spend?</DialogTitle>
              </DialogHeader>
              <TreadingForm />
            </DialogContent>
          </Dialog>
        </div>
      </div>
      <div className="mt-14">
        <StockChart />
      </div>
    </div>
  );
};

export default StockDetails;
