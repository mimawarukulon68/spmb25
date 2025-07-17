'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Download, X, FileText, RefreshCw } from 'lucide-react';
import type { RegistrationFormData } from '@/lib/schemas';
import { FormulirF4 } from '@/components/forms/FormulirF4';
import { generatePDF } from '@/lib/pdf-generator';
import { useToast } from '@/hooks/use-toast';
import { TransformWrapper, TransformComponent, ReactZoomPanPinchRef } from 'react-zoom-pan-pinch';

interface MobilePdfPreviewProps {
  isOpen: boolean;
  onClose: () => void;
  registration: RegistrationFormData;
  isDirty: boolean;
}

export function MobilePdfPreview({ isOpen, onClose, registration, isDirty }: MobilePdfPreviewProps) {
  const { toast } = useToast();
  const pdfPreviewId = 'pdf-preview-html-mobile';
  const [isGenerating, setIsGenerating] = useState(false);
  const transformWrapperRef = useRef<ReactZoomPanPinchRef>(null);

  const fileName = `Formulir_SPMB_${registration.siswa.namaLengkap}.pdf`;

  /**
   * Prevents the whole page from zooming when the user pinches inside the dialog on a mobile device.
   * This is a crucial UX fix for mobile.
   */
  useEffect(() => {
    if (isOpen) {
      const viewport = document.querySelector('meta[name="viewport"]');
      const originalContent = viewport?.getAttribute('content');
      
      if (viewport) {
        viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, user-scalable=no');
      }

      return () => {
        if (viewport && originalContent) {
          viewport.setAttribute('content', originalContent);
        }
      };
    }
  }, [isOpen]);

  /**
   * Helper function to get the preview element and generate a PDF blob.
   * This avoids code duplication in download and new tab functions.
   */
  const createPdfBlob = async (): Promise<Blob | null> => {
    const element = document.getElementById(pdfPreviewId);
    if (!element) {
      toast({
        title: 'Gagal',
        description: 'Elemen pratinjau PDF tidak ditemukan.',
        variant: 'destructive',
      });
      return null;
    }

    try {
      return await generatePDF(element, fileName);
    } catch (error) {
      console.error('Error generating PDF blob:', error);
      toast({
        title: 'Gagal Membuat PDF',
        description: 'Terjadi kesalahan saat membuat file PDF.',
        variant: 'destructive',
      });
      return null;
    }
  };

  const handleDownload = async () => {
    setIsGenerating(true);
    const blob = await createPdfBlob();
    if (blob) {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast({
        title: 'PDF Berhasil Diunduh',
        description: 'File telah disimpan ke perangkat Anda.',
      });
    }
    setIsGenerating(false);
  };

  const openPdfInNewTab = async () => {
    setIsGenerating(true);
    const blob = await createPdfBlob();
    if (blob) {
      const url = URL.createObjectURL(blob);
      window.open(url, '_blank');
      toast({
        title: 'PDF Dibuka di Tab Baru',
        description: 'Gunakan menu browser untuk download atau print.',
      });
    }
    setIsGenerating(false);
  };

  return (
    <>
      {/* Hidden element for PDF generation. Placed outside for consistent rendering. */}
      <div style={{ position: 'absolute', left: '-9999px', top: 0 }}>
        <div id={pdfPreviewId}>
          <FormulirF4 registration={registration} isDirty={isDirty} />
        </div>
      </div>

      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent
          className="max-w-full w-full h-screen p-0 gap-0 m-0 rounded-none flex flex-col"
          style={{ height: '100dvh' }}
        >
          <DialogHeader className="p-3 border-b bg-white z-10 flex-shrink-0">
            <div className="relative flex items-center justify-center w-full">
              <DialogTitle className="text-lg font-semibold text-center">
                Formulir SPMB - Folio
              </DialogTitle>
              <DialogDescription className="sr-only">
                Pratinjau formulir pendaftaran dalam format PDF untuk perangkat mobile.
              </DialogDescription>
              <Button variant="ghost" size="sm" onClick={onClose} className="absolute right-0 h-8 w-8 p-0">
                <X className="w-4 h-4" />
              </Button>
            </div>
          </DialogHeader>

          <TransformWrapper
            ref={transformWrapperRef}
            initialScale={0.5}
            minScale={0.2}
            maxScale={4}
            centerOnInit
            limitToBounds
            doubleClick={{ disabled: true }}
          >
            <div className="flex-1 overflow-hidden bg-gray-100">
              <TransformComponent
                wrapperStyle={{ width: '100%', height: '100%' }}
                contentStyle={{ width: 'fit-content', margin: 'auto' }}
              >
                <div className="bg-white shadow-lg" style={{ width: '210mm', minHeight: '330mm' }}>
                  <FormulirF4 registration={registration} isDirty={isDirty} />
                </div>
              </TransformComponent>
            </div>

            <div className="border-t bg-white flex-shrink-0">
              <div className="flex gap-2 justify-center items-center max-w-sm mx-auto p-3">
                <Button onClick={openPdfInNewTab} disabled={isGenerating} variant="outline" className="flex-1" size="sm">
                  <FileText className="w-4 h-4 mr-2" />
                  Pratinjau
                </Button>
                <Button 
                  onClick={() => transformWrapperRef.current?.resetTransform()} 
                  variant="outline" 
                  size="icon" 
                  aria-label="Reset View"
                >
                  <RefreshCw className="w-4 h-4" />
                </Button>
                <Button onClick={handleDownload} disabled={isGenerating} className="bg-green-600 hover:bg-green-700 flex-1" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </div>
          </TransformWrapper>
        </DialogContent>
      </Dialog>
    </>
  );
}
