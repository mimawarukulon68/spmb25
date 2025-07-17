'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription, // Added DialogDescription import
} from '@/components/ui/dialog';
import {
  Download,
  X,
  FileText,
  RefreshCw,
} from 'lucide-react';
import type { RegistrationFormData } from '@/lib/schemas';
import { FormulirF4 } from '@/components/forms/FormulirF4';
import { generatePDF } from '@/lib/pdf-generator';
import { useToast } from '@/hooks/use-toast';
import { TransformWrapper, TransformComponent, ReactZoomPanPinchRef } from "react-zoom-pan-pinch";

interface DesktopPdfPreviewProps {
  isOpen: boolean;
  onClose: () => void;
  registration: RegistrationFormData;
}

export function DesktopPdfPreview({ isOpen, onClose, registration }: DesktopPdfPreviewProps) {
  const { toast } = useToast();
  const pdfPreviewId = 'pdf-preview-html-desktop';
  const [isGeneratingDownload, setIsGeneratingDownload] = useState(false);
  const transformWrapperRef = useRef<ReactZoomPanPinchRef>(null); // Create a ref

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
      console.error("Error downloading PDF:", error); // Added error logging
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
      console.error("Error opening PDF in new tab:", error); // Added error logging
      toast({
        title: "Gagal membuka PDF",
        description: "Terjadi kesalahan saat membuka PDF",
        variant: "destructive",
      });
    } finally {
      setIsGeneratingDownload(false);
    }
  };

  return (
    <>
      {/* Hidden element for PDF generation. Keep it for accurate PDF generation regardless of UI scaling. */}
      <div style={{ position: 'absolute', left: '-9999px', zIndex: -1 }}>
        <div id={pdfPreviewId} className="bg-white" style={{width: '210mm', minHeight: '330mm'}}>
          <FormulirF4 registration={registration} />
        </div>
      </div>
      
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent
          className="max-w-full w-full h-screen p-0 gap-0 m-0 rounded-none flex flex-col"
          style={{ height: "100dvh" }}
        >
          <DialogHeader className="p-3 border-b bg-background z-10 flex-shrink-0 rounded-t-lg">
            <div className="relative flex items-center justify-center w-full">
              <DialogTitle className="text-lg font-semibold text-center">
                Pratinjau Formulir - Folio
              </DialogTitle>
              {/* Added DialogDescription for accessibility */}
              <DialogDescription className="sr-only">
                Pratinjau formulir pendaftaran dalam format PDF.
              </DialogDescription>
              <Button variant="ghost" size="sm" onClick={onClose} className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0">
                <X className="w-4 h-4" />
              </Button>
            </div>
          </DialogHeader>
          
          <div className="flex-1 overflow-auto bg-gray-200"> {/* This div ensures scrollability for the content if it overflows */} 
            <TransformWrapper
              ref={transformWrapperRef} // Assign the ref here
              key={isOpen ? 'open' : 'closed'} // Force remount on open/close for reset
              centerOnInit // Center on initial render
              minScale={0.1}
              maxScale={4}
              doubleClick={{ disabled: true }}
              initialScale={0.4} // A fixed initial scale (adjust as needed for ideal "fit" visually)
              wheel={{ step: 0.1 }} // Removed activationKeys to enable simple scroll zoom
              panning={{ velocityEqualToMove: true }} // Panning with velocity
            >
              <TransformComponent
                wrapperStyle={{ width: "100%", height: "100%" }}
                // contentStyle removed, TransformWrapper's centerOnInit handles centering
              >
                <div className="bg-white shadow-lg" style={{width: '210mm', minHeight: '330mm'}}>
                  <FormulirF4 registration={registration} />
                </div>
              </TransformComponent>
            </TransformWrapper>
          </div>

          <div className="border-t bg-background flex-shrink-0 p-3 rounded-b-lg"> {/* Button bar always visible at the bottom */} 
            <div className="flex gap-2 justify-center items-center max-w-lg mx-auto">
              <Button onClick={openPdfInNewTab} disabled={isGeneratingDownload} variant="outline" className="flex-1" size="sm">
                <FileText className="w-4 h-4 mr-2" />
                Buka di Tab Baru
              </Button>
              <Button 
                onClick={() => transformWrapperRef.current?.resetTransform()} 
                variant="outline" 
                size="icon" 
                aria-label="Reset View"
              >
                <RefreshCw className="w-4 h-4" />
              </Button>
              <Button onClick={handleDownload} disabled={isGeneratingDownload} className="bg-green-600 hover:bg-green-700 flex-1" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
