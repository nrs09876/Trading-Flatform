import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { BookmarkFilledIcon } from "@radix-ui/react-icons";
import { Button } from "@/components/ui/button";

const Watchlist = () => {
  const handleRemoveToWatchlist = (value) => {
    console.log("Remove:", value);
  };

  return (
    <div className="p-5 lg:p-20">
      <h1 className="text-3xl pb-5 font-bold">Watchlist</h1>
      <Table className="border">
        <TableHeader>
          <TableRow>
            <TableHead className="py-5">Coin</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Unit</TableHead>
            <TableHead>Change</TableHead>
            <TableHead>Change%</TableHead>
            <TableHead>VOLUME</TableHead>
            <TableHead className="text-right text-red-600">REMOVE</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {[1, 2, 3, 4, 5].map((item, index) => (
            <TableRow key={index}>
              <TableCell className="font-medium flex items-center gap-2">
                <Avatar>
                  <AvatarImage src="https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png" />
                </Avatar>
                <span>Bitcoin</span>
              </TableCell>

              <TableCell>$67,680</TableCell>
              <TableCell>BTC</TableCell>
              <TableCell>36674364426</TableCell>
              <TableCell>-0.4121%</TableCell>
              <TableCell>$1.35T</TableCell>

              <TableCell className="text-right">
                <Button
                  variant="ghost"
                  onClick={() => handleRemoveToWatchlist(item)}
                  size="icon"
                  className="h-10 w-10"
                >
                  <BookmarkFilledIcon className="w-6 h-6" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default Watchlist;
