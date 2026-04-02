import React from "react";
import { Avatar, AvatarImage } from "../../components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";

const Wallet = () => {
  return (
    <div className="p-5 lg:p-20">
      <h1 className="text-3xl pb-5 font-bold">Withdrawal</h1>
      <Table className="border">
        <TableHeader>
          <TableRow>
            <TableHead className="py-5">Date</TableHead>
            <TableHead>Method</TableHead>
            <TableHead>Anount</TableHead>
            <TableHead className="text-right">Status</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {[1, 2, 3, 4, 5].map((item, index) => (
            <TableRow key={index}>
              <TableCell>
                <p> Feb 23, 2026 at 11:30</p>
              </TableCell>

              <TableCell>Bank</TableCell>

              <TableCell>$90</TableCell>

              <TableCell className="text-right text-green-500">
                SUCCESS
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default Wallet;
