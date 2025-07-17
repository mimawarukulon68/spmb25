"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { FileCheck2, FileSearch } from 'lucide-react';
import type { RegistrationFormData } from '@/lib/schemas';
import type { WilayahOption } from '../registration-form';
import { MobilePdfPreview } from '@/components/forms/MobilePdfPreview';
import { DesktopPdfPreview } from '@/components/forms/DesktopPdfPreview';
import { useIsMobile } from '@/hooks/use-mobile';


interface Step5ReviewProps {
    formData: RegistrationFormData;
    districts: WilayahOption[]; 
    villages: WilayahOption[];
    isDirty: boolean;
}

export const Step5Review: React.FC<Step5ReviewProps> = ({
    formData,
    districts,
    villages,
    isDirty
}: Step5ReviewProps) => {
    const [isPdfPreviewOpen, setIsPdfPreviewOpen] = React.useState(false);
    const isMobile = useIsMobile();
    
    const getRegistrationDataForPreview = () => {
        const selectedDistrict = districts.find(d => d.value === formData.siswa.kecamatan);
        const selectedVillage = villages.find(v => v.value === formData.siswa.desaKelurahan);

        const dataForPreview = JSON.parse(JSON.stringify(formData));

        if (selectedDistrict) {
            dataForPreview.siswa.kecamatanLabel = selectedDistrict.label;
        }
        if (selectedVillage) {
            dataForPreview.siswa.desaKelurahanLabel = selectedVillage.label;
        }

        dataForPreview.siswa.provinsiLabel = "Jawa Timur";
        dataForPreview.siswa.kabupatenLabel = "KAB. LAMONGAN";

        const modaLabels = formData.siswa.modaTransportasi.map(id => {
            if (id === 'lainnya') {
                return `Lainnya: ${formData.siswa.modaTransportasiLainnya || '-'}`;
            }
            const opt = [
                { id: "jalan_kaki", label: "Jalan Kaki" },
                { id: "bersepeda", label: "Bersepeda" },
                { id: "kendaraan_bermotor", label: "Kendaraan Bermotor" },
                { id: "kendaraan_umum_angkot", label: "Kendaraan Umum/Angkot" },
                { id: "jemputan_sekolah", label: "Jemputan Sekolah" },
            ].find(opt => opt.id === id);
            return opt ? opt.label : id;
        });

        dataForPreview.siswa.modaTransportasiLabel = modaLabels.join(', ');

        return dataForPreview;
    };
    
    return (
        <Card className="w-full shadow-lg">
            <CardHeader className="items-center bg-muted/50">
                <FileCheck2 className="w-8 h-8 mb-2 text-primary" />
                <CardTitle className="font-headline text-xl text-center">Review Akhir & Pratinjau Cetak</CardTitle>
                <CardDescription className="text-center pt-1">
                    Pastikan semua data sudah benar dengan memeriksa pratinjau. Jika sudah yakin, Anda dapat melanjutkan untuk mengirim pendaftaran.
                </CardDescription>
            </CardHeader>
            <CardContent className="pt-8 flex justify-center items-center">
                 <Button type="button" onClick={() => setIsPdfPreviewOpen(true)}>
                    <FileSearch className="mr-2 h-4 w-4" />
                    Lihat Pratinjau Formulir
                </Button>
            </CardContent>

             {isMobile ? (
                 <MobilePdfPreview
                    isOpen={isPdfPreviewOpen}
                    onClose={() => setIsPdfPreviewOpen(false)}
                    registration={getRegistrationDataForPreview()}
                    isDirty={isDirty}
                />
             ) : (
                <DesktopPdfPreview
                    isOpen={isPdfPreviewOpen}
                    onClose={() => setIsPdfPreviewOpen(false)}
                    registration={getRegistrationDataForPreview()}
                    isDirty={isDirty}
                />
             )}
        </Card>
    );
};
