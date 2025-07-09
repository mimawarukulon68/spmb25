
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Download,
  X,
  FileText,
} from "lucide-react";
import type { RegistrationFormData } from "@/lib/schemas";
import { FormulirF4 } from "@/components/forms/FormulirF4";
import { generatePDF } from "@/lib/pdf-generator";
import { useToast } from "@/hooks/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";

interface PdfPreviewProps {
  isOpen: boolean;
  onClose: () => void;
  registration: RegistrationFormData;
}

export function PdfPreview({ isOpen, onClose, registration }: PdfPreviewProps) {
  const [pdfUrl, setPdfUrl] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [isGeneratingDownload, setIsGeneratingDownload] = useState(false);
  const { toast } = useToast();
  const isMobile = useIsMobile();
  const pdfPreviewId = "pdf-preview-html";

  // Desktop: klik tombol langsung buka tab baru, tidak render modal
  useEffect(() => {
    if (isOpen && !isMobile) {
      setTimeout(() => {
        openPdfInNewTab();
        onClose();
      }, 400); // beri jeda agar DOM siap
    }
    // eslint-disable-next-line
  }, [isOpen, isMobile]);

  // Handle viewport meta tag for mobile pinch-to-zoom control
  useEffect(() => {
    if (!isMobile) return;

    const viewport = document.querySelector('meta[name="viewport"]');
    if (!viewport) return;

    const originalContent = viewport.getAttribute('content');

    if (isOpen) {
      // Prevent page zoom when modal is open to allow for element-specific zoom
      viewport.setAttribute('content', `${originalContent}, user-scalable=no`);
    }

    // Cleanup function to restore viewport settings when component unmounts or modal closes
    return () => {
      if (originalContent) {
        viewport.setAttribute('content', originalContent);
      }
    };
  }, [isOpen, isMobile]);

  // Fungsi ambil elemen HTML preview
  const getPreviewElement = () => {
    return document.getElementById(pdfPreviewId);
  };

  const fileName = `Formulir_SPMB_${registration.siswa.namaLengkap}.pdf`;

  const handleDownload = async () => {
    const element = getPreviewElement();
    if (!element) {
      toast({
        title: "Gagal",
        description: "Preview tidak ditemukan",
        variant: "destructive",
      });
      return;
    }
    setIsGeneratingDownload(true);
    try {
      const blob = await generatePDF(element, fileName);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast({
        title: "PDF berhasil diunduh",
        description: "File telah disimpan ke perangkat Anda",
      });
    } catch (error) {
      toast({
        title: "Gagal mengunduh PDF",
        description: "Terjadi kesalahan saat mengunduh PDF",
        variant: "destructive",
      });
    } finally {
      setIsGeneratingDownload(false);
    }
  };

  const openPdfInNewTab = async () => {
    const element = getPreviewElement();
    if (!element) {
      toast({
        title: "Gagal",
        description: "Preview tidak ditemukan",
        variant: "destructive",
      });
      return;
    }
    setIsGeneratingDownload(true);
    try {
      const blob = await generatePDF(element, fileName);
      const url = URL.createObjectURL(blob);
      window.open(url, "_blank");
      toast({
        title: "PDF dibuka di tab baru",
        description: "Gunakan menu browser untuk download atau print",
      });
    } catch (error) {
      toast({
        title: "Gagal membuka PDF",
        description: "Terjadi kesalahan saat membuka PDF",
        variant: "destructive",
      });
    } finally {
      setIsGeneratingDownload(false);
    }
  };

  const handleClose = () => {
    if (pdfUrl) {
      URL.revokeObjectURL(pdfUrl);
      setPdfUrl("");
    }
    onClose();
  };

  return (
    <>
      {/* Elemen tersembunyi untuk html-to-image, harus tetap ada di DOM */}
      <div style={{ position: "absolute", left: "-9999px", top: 0 }}>
        <div id={pdfPreviewId}>
          <FormulirF4 registration={registration} />
        </div>
      </div>
      {/* Modal hanya untuk mobile */}
      {isMobile && (
        <Dialog open={isOpen} onOpenChange={handleClose}>
          <DialogContent
            className="max-w-full w-full h-screen p-0 gap-0 m-0 rounded-none flex flex-col"
            style={{ height: "100dvh" }}
          >
            <DialogHeader className="p-3 border-b bg-white z-10 flex-shrink-0">
              <div className="flex items-center justify-between">
                <DialogTitle className="text-lg font-semibold">
                  Pratinjau Formulir Pendaftaran
                </DialogTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClose}
                  className="h-8 w-8 p-0"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </DialogHeader>
            <div className="flex-1 overflow-auto bg-gray-100 flex justify-center">
                <div className="min-w-fit h-fit p-4">
                  <div
                    className="bg-white shadow-lg"
                    style={{
                      width: "210mm",
                      minHeight: "330mm",
                    }}
                  >
                    <FormulirF4 registration={registration} />
                  </div>
                </div>
            </div>
            {/* Mobile Footer with Action Buttons */}
            <div className="border-t bg-white flex-shrink-0">
              <div className="flex gap-3 justify-center max-w-sm mx-auto p-3">
                <Button
                  onClick={openPdfInNewTab}
                  disabled={isGeneratingDownload || isLoading}
                  variant="outline"
                  className="flex-1"
                  size="sm"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Pratinjau PDF
                </Button>
                <Button
                  onClick={handleDownload}
                  disabled={isGeneratingDownload || isLoading}
                  className="bg-green-600 hover:bg-green-700 flex-1"
                  size="sm"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
