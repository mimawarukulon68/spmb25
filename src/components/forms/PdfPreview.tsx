'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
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
import { useIsMobile } from '@/hooks/use-mobile';
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";

interface PdfPreviewProps {
  isOpen: boolean;
  onClose: () => void;
  registration: RegistrationFormData;
}

export function PdfPreview({ isOpen, onClose, registration }: PdfPreviewProps) {
  const { toast } = useToast();
  const isMobile = useIsMobile();
  const pdfPreviewId = 'pdf-preview-html';
  const [isGeneratingDownload, setIsGeneratingDownload] = useState(false);
  
  // Prevent page zoom on mobile when modal is open
  useEffect(() => {
    if (isMobile && isOpen) {
      const viewport = document.querySelector('meta[name="viewport"]');
      if (viewport) {
        const originalContent = viewport.getAttribute('content');
        viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, user-scalable=no');

        return () => {
          if (originalContent) {
            viewport.setAttribute('content', originalContent);
          }
        };
      }
    }
  }, [isOpen, isMobile]);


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

  // Desktop behavior: auto open in new tab and close modal
  useEffect(() => {
    if (isOpen && !isMobile) {
      setTimeout(() => {
        openPdfInNewTab();
        onClose();
      }, 400);
    }
    // eslint-disable-next-line
  }, [isOpen, isMobile]);

  return (
    <>
      {/* Hidden element for PDF generation */}
      <div style={{ position: "absolute", left: "-9999px", top: 0 }}>
        <div id={pdfPreviewId}>
          <FormulirF4 registration={registration} />
        </div>
      </div>
      
      {/* Mobile Modal */}
      {isMobile && (
        <Dialog open={isOpen} onOpenChange={onClose}>
          <DialogContent
            className="max-w-full w-full h-screen p-0 gap-0 m-0 rounded-none flex flex-col"
            style={{ height: "100dvh" }}
          >
            <DialogHeader className="p-3 border-b bg-white z-10 flex-shrink-0">
              <div className="relative flex items-center justify-center w-full">
                <DialogTitle className="text-lg font-semibold text-center">
                  Formulir SPMB - Folio
                </DialogTitle>
                <Button variant="ghost" size="sm" onClick={onClose} className="absolute right-0 h-8 w-8 p-0">
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </DialogHeader>
            
            <TransformWrapper
              initialScale={0.5}
              minScale={0.2}
              maxScale={4}
              centerOnInit
              limitToBounds
              doubleClick={{ disabled: true }}
            >
              {({ resetTransform, ...rest }) => (
                <>
                  <div className="flex-1 overflow-hidden bg-gray-100">
                    <TransformComponent
                      wrapperStyle={{ width: "100%", height: "100%" }}
                      contentStyle={{ width: "fit-content", margin: "auto" }}
                    >
                      <div className="bg-white shadow-lg" style={{width: '210mm', minHeight: '330mm'}}>
                        <FormulirF4 registration={registration} />
                      </div>
                    </TransformComponent>
                  </div>

                  <div className="border-t bg-white flex-shrink-0">
                    <div className="flex gap-2 justify-center items-center max-w-sm mx-auto p-3">
                      <Button onClick={openPdfInNewTab} disabled={isGeneratingDownload} variant="outline" className="flex-1" size="sm">
                        <FileText className="w-4 h-4 mr-2" />
                        Pratinjau
                      </Button>
                      <Button onClick={() => resetTransform()} variant="outline" size="icon" aria-label="Reset View">
                        <RefreshCw className="w-4 h-4" />
                      </Button>
                      <Button onClick={handleDownload} disabled={isGeneratingDownload} className="bg-green-600 hover:bg-green-700 flex-1" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </TransformWrapper>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
