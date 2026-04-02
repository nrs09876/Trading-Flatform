import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { useNavigate } from "react-router-dom";

const AssetTable = () => {
  const navigate = useNavigate();

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[150px]">Coin</TableHead>
          <TableHead>SYMBOL</TableHead>
          <TableHead>VOLUME</TableHead>
          <TableHead>MARKET CAP</TableHead>
          <TableHead>24H</TableHead>
          <TableHead className="text-right">PRICE</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {[1, 2, 3, 4, 5].map((item, index) => (
          <TableRow key={index}>
            <TableCell
              onClick={() => navigate("/market/bitcoin")}
              className="font-medium flex items-center gap-2 cursor-pointer hover:text-blue-500"
            >
              <Avatar>
                <AvatarImage
                  src="https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png?1696501400"
                  alt="Bitcoin"
                />
                <AvatarFallback>BTC</AvatarFallback>
              </Avatar>

              <span>Bitcoin</span>
            </TableCell>

            <TableCell>BTC</TableCell>
            <TableCell>36,674,364,426</TableCell>
            <TableCell>1,352,786,356,365</TableCell>
            <TableCell className="text-red-500">-0.41%</TableCell>
            <TableCell className="text-right">$67,680</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default AssetTable;
