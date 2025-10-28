import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Trash2 } from "lucide-react";
import { supabase, FileRecord } from "../lib/supabase";
import { storage } from "../lib/storage";
import { DeleteDialog } from "../components/DeleteDialog";

export function DetailList() {
  const [selectedFileId, setSelectedFileId] = useState<string | null>(() =>
    storage.getSelectedFileId()
  );

  const [isDeleteOpen, setIsDeleteOpen] = useState<boolean>(false);
  const [deleteFileId, setDeleteFileId] = useState<string | null>(null);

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
    if (files.length > 0 && !selectedFileId) {
      const firstFileId = files[0].id;
      setSelectedFileId(firstFileId);
      storage.setSelectedFileId(firstFileId);
    }
  }, [files, selectedFileId]);

  useEffect(() => {
    if (selectedFileId) {
      storage.setSelectedFileId(selectedFileId);
    }
  }, [selectedFileId]);

  const selectedFile = files.find((f) => f.id === selectedFileId);
  const currentIndex = files.findIndex((f) => f.id === selectedFileId);

  const handleNext = () => {
    if (currentIndex < files.length - 1) {
      const nextFile = files[currentIndex + 1];
      setSelectedFileId(nextFile.id);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      const prevFile = files[currentIndex - 1];
      setSelectedFileId(prevFile.id);
    }
  };

  const handleDelete = async (fileId: string) => {
    setIsDeleteOpen(true);
    setDeleteFileId(fileId);
  };

  const handleDeleteSuccess = async () => {
    if (selectedFileId === deleteFileId) {
      const newIndex = Math.max(0, currentIndex - 1);
      if (files.length > 1) {
        setSelectedFileId(
          files[newIndex === currentIndex ? newIndex + 1 : newIndex].id
        );
      } else {
        setSelectedFileId(null);
      }
    }

    refetch();
    setIsDeleteOpen(false);
  };

  const handleDeleteCancel = () => {
    setIsDeleteOpen(false);
    setDeleteFileId(null);
  };

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="h-full flex bg-white">
      <aside className="w-96 border-r border-gray-200 flex flex-col">
        <header className="border-b border-gray-200 px-6 py-4">
          <h2 className="text-xl font-semibold text-gray-900">Files</h2>
          <p className="text-sm text-gray-500 mt-1">
            {files.length} {files.length === 1 ? "file" : "files"} uploaded
          </p>
        </header>

        <div className="flex-1 overflow-y-auto">
          {files.map((file) => (
            <button
              key={file.id}
              onClick={() => setSelectedFileId(file.id)}
              className={`w-full text-left px-6 py-4 border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                selectedFileId === file.id
                  ? "bg-blue-50 border-l-4 border-l-blue-600"
                  : ""
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 truncate">
                    {file.file_name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {new Date(file.uploaded_date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Type: {file.file_type.includes("pdf") ? "PDF" : "Image"}
                  </p>
                  <p className="text-xs text-green-600 mt-1 font-medium">
                    Success
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(file.id);
                  }}
                  className="text-gray-400 hover:text-red-600 transition-colors p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </button>
          ))}
        </div>

        {files.length === 0 && (
          <div className="flex-1 flex items-center justify-center px-6 py-12 text-center">
            <div>
              <p className="text-gray-500 font-medium">No files uploaded yet</p>
              <p className="text-sm text-gray-400 mt-2">
                Upload files from the Dashboard
              </p>
            </div>
          </div>
        )}
      </aside>

      <main className="flex-1 flex flex-col">
        {selectedFile ? (
          <>
            <header className="border-b border-gray-200 px-8 py-4 flex items-center justify-between">
              <a
                href="/"
                className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                title="Dashboard"
              >
                <ChevronLeft className="w-5 h-5" />
              </a>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {selectedFile.file_name}
                </h1>
                <p className="text-center text-sm text-gray-500 mt-1">
                  Document {currentIndex + 1}/{files.length}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrevious}
                  disabled={currentIndex === 0}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  title="Previous"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  disabled={currentIndex === files.length - 1}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  title="Next"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </header>

            <div className="flex-1 overflow-auto p-8 bg-gray-50">
              <div className="max-w-5xl mx-auto bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                {selectedFile.file_type.includes("pdf") ? (
                  <iframe
                    src={selectedFile.file_url}
                    className="w-full h-[calc(100vh-16rem)]"
                    title={selectedFile.file_name}
                  />
                ) : (
                  <div className="flex items-center justify-center p-8">
                    <img
                      src={selectedFile.file_url}
                      alt={selectedFile.file_name}
                      className="max-w-full max-h-[calc(100vh-20rem)] object-contain"
                    />
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <p className="text-gray-500 font-medium text-lg">
                No file selected
              </p>
              <p className="text-sm text-gray-400 mt-2">
                Select a file from the left panel to view
              </p>
            </div>
          </div>
        )}
      </main>

      <DeleteDialog
        isOpen={isDeleteOpen}
        deleteFileId={deleteFileId}
        onClose={handleDeleteCancel}
        onSuccess={handleDeleteSuccess}
      />
    </div>
  );
}
