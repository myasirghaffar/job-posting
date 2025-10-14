import React from "react";
import { DownloadIcon, DocumentIcon } from "../../../../assets/icons/icons";

const FilesDocs = ({ jobData }) => {
  const documents = [
    {
      id: 1,
      name: "Kitchen_Layout_Plans.pdf",
      size: "2.4 MB",
      type: "PDF",
    },
    {
      id: 2,
      name: "Kitchen_Layout_Plans.pdf",
      size: "2.4 MB",
      type: "PDF",
    },
    {
      id: 3,
      name: "Kitchen_Layout_Plans.pdf",
      size: "2.4 MB",
      type: "PDF",
    },
    {
      id: 4,
      name: "Kitchen_Layout_Plans.pdf",
      size: "2.4 MB",
      type: "PDF",
    },
    {
      id: 5,
      name: "Kitchen_Layout_Plans.pdf",
      size: "2.4 MB",
      type: "PDF",
    },
    {
      id: 6,
      name: "Kitchen_Layout_Plans.pdf",
      size: "2.4 MB",
      type: "PDF",
    },
  ];

  const handleDownload = (document) => {
    console.log("Downloading:", document.name);
    // Handle download logic here
  };

  return (
    <div className="w-full">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-[#8D90922B]">
        <h3 className="text-xl font-medium text-secondary mb-2">
          Project Files & Documents
        </h3>
        <p className="text-[#9CA3AF] text-xs font-normal mb-6">
          Files uploaded by the client
        </p>

        <div className="space-y-3">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 border border-[#8D90922B] rounded-2xl hover:bg-gray-50 transition-colors"
              style={{ boxShadow: "0px 10px 10px 0px #0000000D" }}
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <DocumentIcon className="w-6 h-6 text-primary flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <h4 className="font-medium text-secondary text-sm truncate">
                    {doc.name}
                  </h4>
                  <p className="text-[#9CA3AF] text-sm font-normal">
                    {doc.size} • {doc.type}
                  </p>
                </div>
              </div>

              <button
                onClick={() => handleDownload(doc)}
                className="flex items-center justify-center gap-2 px-3 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors w-full sm:w-auto flex-shrink-0"
              >
                <DownloadIcon className="w-4 h-4" />
                <span className="text-xs font-medium">Download</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilesDocs;
