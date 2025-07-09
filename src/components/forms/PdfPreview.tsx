
'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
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

interface PdfPreviewProps {
  isOpen: boolean;
  onClose: () => void;
  registration: RegistrationFormData;
}

// Helper function to calculate distance between two touch points
const getDistance = (touches: TouchList): number => {
  const [touch1, touch2] = [touches[0], touches[1]];
  return Math.sqrt(
    Math.pow(touch1.clientX - touch2.clientX, 2) + Math.pow(touch1.clientY - touch2.clientY, 2)
  );
};

export function PdfPreview({ isOpen, onClose, registration }: PdfPreviewProps) {
  const { toast } = useToast();
  const isMobile = useIsMobile();
  const pdfPreviewId = 'pdf-preview-html';
  const [isGeneratingDownload, setIsGeneratingDownload] = useState(false);

  // --- State and Refs for Gesture Handling ---
  const [transform, setTransform] = useState({ scale: 0.5, x: 0, y: 0 });
  const viewContainerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Store initial state of a gesture
  const gestureStateRef = useRef({
    initialPinchDistance: 0,
    initialTransform: { scale: 0.5, x: 0, y: 0 },
    lastPanPoint: { x: 0, y: 0 },
    isPinching: false,
  });

  // --- Functions for View Control ---
  const setInitialView = useCallback(() => {
    if (isMobile && viewContainerRef.current && contentRef.current) {
        const containerWidth = viewContainerRef.current.offsetWidth;
        // A4 width in mm is 210. In pixels at 96 DPI it's about 794px.
        // We use a fixed value to avoid layout shifts.
        const contentWidth = 794; 
        const scale = containerWidth / contentWidth;
        setTransform({ scale: scale * 0.95, x: 0, y: 0 });
    } else {
        setTransform({ scale: 1, x: 0, y: 0 });
    }
  }, [isMobile]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => setInitialView(), 0);
    }
  }, [isOpen, setInitialView]);
  
  const resetView = () => {
    setInitialView();
  };
  
  // --- Gesture Handlers (Touch Events) ---
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) { // Pinch Start
      gestureStateRef.current.isPinching = true;
      gestureStateRef.current.initialPinchDistance = getDistance(e.touches);
      gestureStateRef.current.initialTransform = { ...transform };
    } else if (e.touches.length === 1) { // Pan Start
      gestureStateRef.current.isPinching = false;
      gestureStateRef.current.lastPanPoint = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    // Prevent page scroll while manipulating content
    if(e.touches.length > 0) e.preventDefault(); 
    
    if (e.touches.length === 2 && gestureStateRef.current.isPinching) { // Pinching
      const newPinchDistance = getDistance(e.touches);
      if (gestureStateRef.current.initialPinchDistance === 0) return;
      const scaleRatio = newPinchDistance / gestureStateRef.current.initialPinchDistance;
      const newScale = gestureStateRef.current.initialTransform.scale * scaleRatio;
      
      setTransform(prev => ({...prev, scale: Math.max(0.3, Math.min(newScale, 4))}));
      
    } else if (e.touches.length === 1 && !gestureStateRef.current.isPinching) { // Panning
      const touch = e.touches[0];
      const dx = touch.clientX - gestureStateRef.current.lastPanPoint.x;
      const dy = touch.clientY - gestureStateRef.current.lastPanPoint.y;

      setTransform(prev => ({
        ...prev,
        x: prev.x + dx,
        y: prev.y + dy,
      }));
      
      gestureStateRef.current.lastPanPoint = { x: touch.clientX, y: touch.clientY };
    }
  };

  const handleTouchEnd = () => {
    gestureStateRef.current.isPinching = false;
  }

  // --- PDF Generation and other helpers ---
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

  // Desktop behavior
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
              <div className="flex items-center justify-between">
                <DialogTitle className="text-lg font-semibold">
                  Pratinjau Formulir
                </DialogTitle>
                <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </DialogHeader>
            
            <div
              ref={viewContainerRef}
              className="flex-1 overflow-hidden bg-gray-100 flex justify-center items-center"
              style={{ touchAction: 'none' }} // Crucial for JS gesture handling
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div
                ref={contentRef}
                style={{
                  transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`,
                  transformOrigin: 'center center',
                }}
              >
                  <div className="bg-white shadow-lg" style={{width: '210mm', minHeight: '330mm'}}>
                    <FormulirF4 registration={registration} />
                  </div>
              </div>
            </div>

            <div className="border-t bg-white flex-shrink-0">
              <div className="flex gap-2 justify-center max-w-sm mx-auto p-3">
                 <Button onClick={resetView} variant="outline" size="icon" aria-label="Reset View">
                  <RefreshCw className="w-4 h-4" />
                </Button>
                <Button onClick={openPdfInNewTab} disabled={isGeneratingDownload} variant="outline" className="flex-1" size="sm">
                  <FileText className="w-4 h-4 mr-2" />
                  Buka PDF
                </Button>
                <Button onClick={handleDownload} disabled={isGeneratingDownload} className="bg-green-600 hover:bg-green-700 flex-1" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
