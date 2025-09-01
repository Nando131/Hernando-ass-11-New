import React from 'react';
import { Table } from 'antd'; // Pastikan paket 'antd' terinstal dan CSS-nya diimpor.

// Tentukan kolom untuk tabel.
const columns = [
  {
    title: 'Nama',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Kelas',
    dataIndex: 'class',
    key: 'class',
  },
  {
    title: 'Nilai',
    dataIndex: 'score',
    key: 'score',
  },
];

// Tentukan sumber data dengan minimal 5 catatan siswa.
const dataSource = [
  {
    key: '1',
    name: 'Alice',
    class: 'A',
    score: 85,
  },
  {
    key: '2',
    name: 'Bob',
    class: 'B',
    score: 92,
  },
  {
    key: '3',
    name: 'Charlie',
    class: 'A',
    score: 78,
  },
  {
    key: '4',
    name: 'Diana',
    class: 'C',
    score: 95,
  },
  {
    key: '5',
    name: 'Eve',
    class: 'B',
    score: 88,
  },
  {
    key: '6',
    name: 'Frank',
    class: 'A',
    score: 91,
  },
];

// Komponen utama halaman yang merender tabel.
const TablePage = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-gray-100">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Daftar Nilai Siswa</h1>
      <div className="w-full max-w-4xl bg-white p-6 rounded-xl shadow-lg">
        {/*
          Komponen Ant Design Table dirender di sini.
          Ia menerima 'dataSource' dan 'columns' sebagai properti untuk menampilkan data.
        */}
        <Table columns={columns} dataSource={dataSource} pagination={false} />
      </div>
    </div>
  );
};

export default TablePage;
