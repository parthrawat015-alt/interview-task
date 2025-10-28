import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import {
  Search,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { supabase, FileRecord } from "../lib/supabase";
import { storage } from "../lib/storage";
import { UploadDialog } from "../components/UploadDialog";

const ITEMS_PER_PAGE = 10;

export function Dashboard() {
  const navigate = useNavigate();
  const [search, setSearch] = useState(() => storage.getDashboardSearch());
  const [currentPage, setCurrentPage] = useState(() =>
    storage.getDashboardPage()
  );
  const [sortConfig, setSortConfig] = useState(() =>
    storage.getDashboardSort()
  );
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  const {
    data: files = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["files"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("files")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as FileRecord[];
    },
  });

  useEffect(() => {
    storage.setDashboardSearch(search);
  }, [search]);

  useEffect(() => {
    storage.setDashboardPage(currentPage);
  }, [currentPage]);

  useEffect(() => {
    storage.setDashboardSort(sortConfig);
  }, [sortConfig]);

  const filteredFiles = files.filter((file) =>
    file.file_name.toLowerCase().includes(search.toLowerCase())
  );

  const sortedFiles = [...filteredFiles].sort((a, b) => {
    const aValue = a[sortConfig.column as keyof FileRecord];
    const bValue = b[sortConfig.column as keyof FileRecord];

    if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
    if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });

  const totalPages = Math.ceil(sortedFiles.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedFiles = sortedFiles.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handleSort = (column: string) => {
    setSortConfig((prev) => ({
      column,
      direction:
        prev.column === column && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const handleFileClick = (fileId: string) => {
    storage.setSelectedFileId(fileId);
    navigate("/detail-list");
  };

  const SortIcon = ({ column }: { column: string }) => {
    if (sortConfig.column !== column) return null;
    return sortConfig.direction === "asc" ? (
      <ChevronUp className="w-4 h-4" />
    ) : (
      <ChevronDown className="w-4 h-4" />
    );
  };

  return (
    <div className="h-full flex flex-col bg-white">
      <header className="border-b border-gray-200 px-8 py-6">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
      </header>

      <div className="flex-1 overflow-auto px-8 py-6">
        <div className="flex items-center justify-between mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search files..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={() => setIsUploadOpen(true)}
            className="ml-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Add Document
          </button>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <>
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                      <button
                        onClick={() => handleSort("id")}
                        className="flex items-center gap-2 hover:text-blue-600"
                      >
                        S.No
                        <SortIcon column="id" />
                      </button>
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                      <button
                        onClick={() => handleSort("file_name")}
                        className="flex items-center gap-2 hover:text-blue-600"
                      >
                        File Name
                        <SortIcon column="file_name" />
                      </button>
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                      <button
                        onClick={() => handleSort("uploaded_date")}
                        className="flex items-center gap-2 hover:text-blue-600"
                      >
                        Uploaded Date
                        <SortIcon column="uploaded_date" />
                      </button>
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                      <button
                        onClick={() => handleSort("uploaded_by")}
                        className="flex items-center gap-2 hover:text-blue-600"
                      >
                        Uploaded By
                        <SortIcon column="uploaded_by" />
                      </button>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {paginatedFiles.map((file, index) => (
                    <tr
                      key={file.id}
                      className="hover:bg-gray-50 transition-colors cursor-pointer"
                      onClick={() => handleFileClick(file.id)}
                    >
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {startIndex + index + 1}
                      </td>
                      <td className="px-6 py-4 text-sm text-blue-600 hover:text-blue-800 font-medium">
                        {file.file_name}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {new Date(file.uploaded_date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {file.uploaded_by}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-6">
                <p className="text-sm text-gray-600">
                  Showing {startIndex + 1} to{" "}
                  {Math.min(startIndex + ITEMS_PER_PAGE, sortedFiles.length)} of{" "}
                  {sortedFiles.length} results
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <span className="text-sm font-medium text-gray-700">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    onClick={() =>
                      setCurrentPage((p) => Math.min(totalPages, p + 1))
                    }
                    disabled={currentPage === totalPages}
                    className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <UploadDialog
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onSuccess={() => {
          refetch();
          setIsUploadOpen(false);
        }}
      />
    </div>
  );
}
