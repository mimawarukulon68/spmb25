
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
  ZoomIn,
  ZoomOut,
  RotateCcw,
  FileText,
  ExternalLink,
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
  const [zoom, setZoom] = useState(1);
  const [mobileZoom, setMobileZoom] = useState(0.5); // Start smaller for mobile
  const [isGeneratingDownload, setIsGeneratingDownload] = useState(false);
  const { toast } = useToast();
  const isMobile = useIsMobile();
  const [pdfPreviewReady, setPdfPreviewReady] = useState(false);
  const pdfPreviewId = "pdf-preview-html";

  // Render elemen tersembunyi untuk PDF (harus visible di DOM, tapi di luar layar)
  useEffect(() => {
    setPdfPreviewReady(isOpen);
    return () => setPdfPreviewReady(false);
  }, [isOpen]);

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

  const generatePreview = async () => {
    setIsLoading(true);
    try {
      // Gunakan preview HTML untuk generate PDF preview (opsional, bisa dihapus jika tidak dipakai)
      // Atau bisa diisi dengan setPdfUrl("") jika hanya ingin preview HTML saja di mobile
      setPdfUrl("");
    } catch (error) {
      toast({
        title: "Gagal membuat pratinjau",
        description: "Terjadi kesalahan saat membuat pratinjau PDF",
        variant: "destructive",
      });
      onClose();
    } finally {
      setIsLoading(false);
    }
  };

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

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.25, 3));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.25, 0.5));
  };

  const handleResetZoom = () => {
    setZoom(1);
  };

  const handleMobileZoomIn = () => {
    setMobileZoom((prev) => Math.min(prev + 0.1, 1.2));
  };

  const handleMobileZoomOut = () => {
    setMobileZoom((prev) => Math.max(prev - 0.1, 0.3));
  };

  const handleMobileResetZoom = () => {
    setMobileZoom(0.5);
  };

  const handleClose = () => {
    if (pdfUrl) {
      URL.revokeObjectURL(pdfUrl);
      setPdfUrl("");
    }
    setZoom(1);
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
            className="max-w-full w-full h-screen p-0 gap-0 m-0 rounded-none"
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
            <div className="flex-1 overflow-auto bg-gray-100">
              <div
                className="h-full overflow-auto bg-gray-100 flex justify-center"
                style={{
                  WebkitOverflowScrolling: "touch",
                }}
              >
                <div className="min-w-fit p-4">
                  <div
                    className="bg-white shadow-lg transition-transform duration-200"
                    style={{
                      width: "210mm",
                      minHeight: "330mm",
                      transform: `scale(${mobileZoom})`,
                      transformOrigin: "top center",
                    }}
                  >
                    <FormulirF4 registration={registration} />
                  </div>
                </div>
              </div>
            </div>
            {/* Mobile Footer with Zoom and Action Buttons */}
            <div className="border-t bg-white flex-shrink-0">
              <div className="flex items-center justify-center gap-4 p-2 border-b">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleMobileZoomOut}
                  disabled={mobileZoom <= 0.3}
                  className="h-8 w-8 p-0"
                >
                  <ZoomOut className="w-4 h-4" />
                </Button>
                <span className="text-sm min-w-[60px] text-center font-medium">
                  {Math.round(mobileZoom * 100)}%
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleMobileZoomIn}
                  disabled={mobileZoom >= 1.2}
                  className="h-8 w-8 p-0"
                >
                  <ZoomIn className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleMobileResetZoom}
                  className="h-8 w-8 p-0"
                >
                  <RotateCcw className="w-4 h-4" />
                </Button>
              </div>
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
