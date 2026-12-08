import { useCallback, useRef, useState } from "react";
import { UploadCloud } from "lucide-react";
import { fileAdded } from "@/lib/lighthouse";

export function DropZone({
  accept,
  multiple = false,
  hint,
  onFiles,
}: {
  accept?: string;
  multiple?: boolean;
  hint?: string;
  onFiles: (files: File[]) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files || files.length === 0) return;
      onFiles(Array.from(files));
      fileAdded();
    },
    [onFiles],
  );

  return (
    <div className="relative group rounded-2xl">
      <div className="brand-halo" />
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={[
          "relative flex flex-col items-center justify-center p-12 border-2 border-dashed rounded-2xl cursor-pointer transition-all glass",
          dragging
            ? "border-brand bg-brand-soft/40 scale-[1.01]"
            : "border-border hover:border-brand",
        ].join(" ")}
      >
        <div className="size-16 bg-brand-soft rounded-full grid place-items-center mb-4">
          <UploadCloud className="size-7 text-brand" />
        </div>
        <h3 className="text-lg font-semibold mb-1">
          {dragging ? "Drop to convert" : "Drop your file here"}
        </h3>
        {hint && <p className="text-muted-foreground text-sm">{hint}</p>}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            inputRef.current?.click();
          }}
          className="mt-6 px-6 py-2.5 bg-brand text-brand-foreground rounded-lg font-semibold text-sm hover:opacity-90 shadow-lg shadow-brand-glow transition-all"
        >
          Select File{multiple ? "s" : ""}
        </button>
        <input
          ref={inputRef}
          type="file"
          aria-label="Choose a file to convert"
          accept={accept}
          multiple={multiple}
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>
    </div>
  );
}