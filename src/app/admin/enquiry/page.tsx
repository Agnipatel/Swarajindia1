"use client";

import { useEffect, useState } from "react";
import { DataTable } from "@/components/DataTable";
import { ColumnDef } from "@tanstack/react-table";
import { getEnquiryList } from "@/store/slice/EnquirySlice";
import { useAppDispatch, useAppSelector } from "@/store/store";
import * as XLSX from "xlsx";

type Enquiry = {
  _id: string;
  product_name: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  quantity: string;
  address: string;
  requirement_details: string;
};

const columns: ColumnDef<Enquiry>[] = [
  {
    header: "S.No.",
    cell: ({ row }) => row.index + 1,
  },
  { accessorKey: "product_name", header: "Title" },
  { accessorKey: "name", header: "Name" },
  { accessorKey: "email", header: "Email" },
  { accessorKey: "phone", header: "Phone" },
  { accessorKey: "country", header: "Country" },
  { accessorKey: "quantity", header: "Quantity" },
  { accessorKey: "address", header: "Address" },
  { accessorKey: "requirement_details", header: "Requirement Details" },
];

export default function EnquiryListPage() {
  const { data, isLoading } = useAppSelector(({ enquiry }) => enquiry);
  const dispatch = useAppDispatch();
  useEffect(() => {
    console.log("object");
    dispatch(getEnquiryList());
  }, []);

  const exportToExcel = () => {
    const exportData = data.map((item, index) => ({
      ID: index + 1,
      "Product Name": item.product_name,
      Name: item.name,
      Email: item.email,
      Phone: item.phone,
      Country: item.country,
      Quantity: item.quantity,
      Address: item.address,
      "Requirement Details": item.requirement_details,
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Enquiries");
    XLSX.writeFile(workbook, "enquiry_list.xlsx");
  };

  return (
    <div className="p-4 mt-12">
      <h1 className="text-xl font-semibold mb-4">Enquiry List</h1>
      <button
        onClick={exportToExcel}
        className="bg-green-600 hover:bg-green-700 text-white py-2 mr-20 px-4 rounded mt-2"
      >
        Export
      </button>
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <DataTable columns={columns} data={data} />
      )}
    </div>
  );
}
