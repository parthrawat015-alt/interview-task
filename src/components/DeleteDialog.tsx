import { X } from "lucide-react";
import { supabase } from "../lib/supabase";
import { useState } from "react";

interface DeleteDialogProps {
  isOpen: boolean;
  deleteFileId: string | null;
  onClose: () => void;
  onSuccess: () => void;
}

export function DeleteDialog({
  isOpen,
  deleteFileId,
  onClose,
  onSuccess,
}: DeleteDialogProps) {
  const [isDeleting, setIsDeleteing] = useState<boolean>(false);

  const handleDelete = async () => {
    setIsDeleteing(true);

    try {
      const { error } = await supabase
        .from("files")
        .delete()
        .eq("id", deleteFileId);
      if (error) throw error;

      onSuccess();
    } catch (err) {
      alert("Failed to delete file");
    } finally {
      setIsDeleteing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Delete File</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="px-6 py-6">
          <p className="text-xl font-medium">
            Are you sure you want to delete this file?
          </p>
        </div>

        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isDeleting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                Deleting...
              </>
            ) : (
              "Delete"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
