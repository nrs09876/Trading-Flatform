import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
const Activity = () => {
  return (
    <div className="p-5 lg:p-20">
      <h1 className="text-3xl pb-5 font-bold">Activity</h1>
      <Table className="border">
        <TableHeader>
          <TableRow>
            <TableHead className="py-5">Date & Time</TableHead>
            <TableHead>Trading Pair</TableHead>
            <TableHead>Buy Price</TableHead>
            <TableHead>Sell Price</TableHead>
            <TableHead>Order Type</TableHead>
            <TableHead className="">Profit/Loss</TableHead>
            <TableHead className="text-right">Value</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {[1, 2, 3, 4, 5].map((item, index) => (
            <TableRow key={index}>
              <TableCell>
                <p> 2026-02-22</p>
                <p className="text-gray-400">12:30:45</p>
              </TableCell>
              <TableCell className="font-medium flex items-center gap-2">
                <Avatar>
                  <AvatarImage src="https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png" />
                </Avatar>
                <span>Bitcoin</span>
              </TableCell>

              <TableCell>$67,680</TableCell>
              <TableCell>36674364426</TableCell>
              <TableCell>-0.4121%</TableCell>
              <TableCell>$1.35T</TableCell>

              <TableCell className="text-right">345</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default Activity;
