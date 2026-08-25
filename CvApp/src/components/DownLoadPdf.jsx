import { Download } from "lucide-react";
export function DownloadButton() {
  const handleDownload = () => {
    window.print();
  };

  return (
    <div className="ButtonBox">
      <button type="button" onClick={handleDownload} className="downloadBtn">
        <Download size={18} />
      </button>
    </div>
  );
}
