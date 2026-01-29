"use client";

import { useEffect, useState } from "react";
import { DataTable } from "@/components/DataTable";
import { ColumnDef } from "@tanstack/react-table";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { getContactList } from "@/store/slice/ContactSlice";
import * as XLSX from "xlsx";

type Contact = {
  name: string;
  email: string;
  phone: string;
  country: string;
  message: string;
};

const columns: ColumnDef<Contact>[] = [
  {
    header: "S.No.",
    cell: ({ row }) => row.index + 1,
  },
  { accessorKey: "name", header: "Name" },
  { accessorKey: "email", header: "Email" },
  { accessorKey: "phone", header: "Phone" },
  { accessorKey: "country", header: "Country" },
  { accessorKey: "message", header: "Message" },
];

export default function ContactListPage() {
  const { data, isLoading } = useAppSelector(({ contact }) => contact);
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(getContactList());
  }, []);

  const exportToExcel = () => {
    const exportData = data.map((item, index) => ({
      ID: index + 1,
      Name: item.name,
      Email: item.email,
      Phone: item.phone,
      Country: item.country,
      Message: item.message,
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Enquiries");
    XLSX.writeFile(workbook, "contact_list.xlsx");
  };

  return (
    <div className="p-4 mt-12">
      <h1 className="text-xl font-semibold mb-4">Contact List</h1>
      <button onClick={exportToExcel} className=" bg-[#214842] hover:bg-green-700 text-white py-2 px-4 rounded mt-2" >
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
