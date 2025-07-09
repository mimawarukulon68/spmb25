"use client";

import React from 'react';
import { format, parse, isValid as isDateValid } from 'date-fns';
import { id as localeID } from 'date-fns/locale/id';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FileCheck2 } from 'lucide-react';
import type { RegistrationFormData, ModaTransportasiType } from '@/lib/schemas';
import { modaTransportasiOptions } from '@/lib/schemas';
import type { WilayahOption } from '../registration-form';
import { Badge } from '@/components/ui/badge';

// New imports for the test
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FormulirF4 } from '@/components/forms/FormulirF4';
import { useIsMobile } from '@/hooks/use-mobile';
import { generatePDF } from '@/lib/pdf-generator';
import { PdfPreview } from '@/components/forms/PdfPreview';

interface Step5ReviewProps {
    formData: RegistrationFormData;
    districts: WilayahOption[];
    villages: WilayahOption[];
}

export const Step5Review: React.FC<Step5ReviewProps> = ({
    formData,
    districts,
    villages
}: Step5ReviewProps) => {

    const renderValue = (value: any, key?: string): string => {
        if (typeof value === 'boolean') return value ? 'Ya' : 'Tidak';
        if (Array.isArray(value) && key === 'modaTransportasi') {
            // Mapping id ke label untuk review
            return value.map((id: string) => {
                if (id === 'lainnya') {
                    const lainnyaText = formData.siswa.modaTransportasiLainnya || '-';
                    return `Lainnya: ${lainnyaText}`;
                }
                const opt = modaTransportasiOptions.find(opt => opt.id === id);
                return opt ? opt.label : id;
            }).join(', ');
        }
        if (Array.isArray(value)) return value.join(', ');
        if (value === '' || value === null || value === undefined) return '-';
        return String(value);
    };

    const displayLabels: Record<string, string> = {
        'namaLengkap': 'Nama Lengkap',
        'namaPanggilan': 'Nama Panggilan',
        'jenisKelamin': 'Jenis Kelamin',
        'nisn': 'NISN',
        'nikSiswa': 'NIK Siswa',
        'tempatLahir': 'Tempat Lahir',
        'tanggalLahir': 'Tanggal Lahir',
        'agama': 'Agama',
        'anakKe': 'Anak Ke-',
        'jumlahSaudaraKandung': 'Jumlah Saudara Kandung',
        'tempatTinggal': 'Tempat Tinggal Saat Ini',
        'provinsi': 'Provinsi',
        'kabupaten': 'Kabupaten/Kota',
        'kecamatan': 'Kecamatan',
        'desaKelurahan': 'Desa/Kelurahan',
        'dusun': 'Dusun',
        'rtRw': 'RT/RW',
        'alamatJalan': 'Alamat Jalan',
        'kodePos': 'Kode Pos',
        'modaTransportasi': 'Moda Transportasi',
        'isDeceased': 'Status Meninggal',
        'nama': 'Nama',
        'nik': 'NIK',
        'tahunLahir': 'Tahun Lahir',
        'pendidikan': 'Pendidikan',
        'pekerjaan': 'Pekerjaan',
        'penghasilan': 'Penghasilan',
        'nomorTelepon': 'Nomor HP',
        'hubungan': 'Hubungan dengan Siswa',
    };

    const renderSectionData = (data: Record<string, any>, sectionName: 'siswa' | 'ayah' | 'ibu' | 'wali') => {
        // Gabungkan value 'Lainnya' ke dalam array/value utama
        const { isDeceased, agamaLainnya, tempatTinggalLainnya, modaTransportasiLainnya, pendidikanLainnya, pekerjaanLainnya, hubunganLainnya, ...displayData } = data;

        // Helper untuk handle field dengan 'Lainnya'
        const getDisplayValue = (key: string, value: any) => {
            if (key === 'modaTransportasi' && Array.isArray(value)) {
                // Gabungkan 'Lainnya' ke dalam array
                return value.map((id: string) => {
                    if (id === 'lainnya') {
                        return `Lainnya: ${modaTransportasiLainnya || '-'}`;
                    }
                    const opt = modaTransportasiOptions.find(opt => opt.id === id);
                    return opt ? opt.label : id;
                });
            }
            if (key === 'pendidikan' && value === 'Lainnya') {
                return `Lainnya: ${pendidikanLainnya || ''}`;
            }
            if (key === 'pekerjaan' && value === 'Lainnya') {
                return `Lainnya: ${pekerjaanLainnya || ''}`;
            }
            if (key === 'hubungan' && value === 'Lainnya (tuliskan)') {
                return `Lainnya: ${hubunganLainnya || ''}`;
            }
            if (key === 'tempatTinggal' && value === 'Lainnya') {
                return `Lainnya: ${tempatTinggalLainnya || ''}`;
            }
            if (key === 'agama' && value === 'Lainnya') {
                return `Lainnya: ${agamaLainnya || ''}`;
            }
            if (key === 'tanggalLahir' && typeof value === 'string') {
                const dateObj = parse(value, 'dd/MM/yyyy', new Date());
                if (isDateValid(dateObj)) {
                    return format(dateObj, 'dd MMMM yyyy', { locale: localeID });
                }
            }
            if (key === 'kecamatan') return districts.find((d: WilayahOption) => d.value === value)?.label || value;
            if (key === 'desaKelurahan') return villages.find((v: WilayahOption) => v.value === value)?.label || value;
            return value;
        };

        return (
            <dl className="space-y-2">
                {Object.entries(displayData).map(([key, value]) => {
                    let displayValue = getDisplayValue(key, value);
                    // Untuk modaTransportasi, tampilkan array join
                    if (key === 'modaTransportasi' && Array.isArray(displayValue)) {
                        displayValue = displayValue.join(', ');
                    }
                    if (key === 'nama' && (sectionName === 'ayah' || sectionName === 'ibu')) {
                        return (
                             <div key={`${sectionName}-${key}`} className="flex justify-between items-start py-2 border-b border-dashed">
                                <dt className="flex items-center gap-2 text-sm text-muted-foreground pr-2">
                                    {displayLabels[key] || key}
                                    {data.isDeceased && <Badge>{sectionName === 'ayah' ? '(Alm.)' : '(Almh.)'}</Badge>}
                                </dt>
                                <dd className="text-sm font-medium text-right break-words">
                                   <span>{renderValue(displayValue, key)}</span>
                                </dd>
                            </div>
                        )
                    }
                    return (
                        <div key={`${sectionName}-${key}`} className="flex justify-between items-start py-2 border-b border-dashed">
                            <dt className="text-sm text-muted-foreground pr-2">{displayLabels[key] || key}</dt>
                            <dd className="text-sm font-medium text-right break-words">
                               <span>{renderValue(displayValue, key)}</span>
                            </dd>
                        </div>
                    );
                })}
            </dl>
        );
    };

    // --- MAPPING LABEL WILAYAH DAN FULLADDRESS ---
    const desaLabel = villages.find(v => v.value === formData.siswa.desaKelurahan)?.label || formData.siswa.desaKelurahan;
    const kecamatanLabel = districts.find(d => d.value === formData.siswa.kecamatan)?.label || formData.siswa.kecamatan;
    const kabupatenLabel = formData.siswa.kabupaten || "Kab. Lamongan";
    const provinsiLabel = formData.siswa.provinsi || "Jawa Timur";
    const fullAddress = React.useMemo(() => {
        const parts: string[] = [];
        if (formData.siswa.alamatJalan) parts.push(formData.siswa.alamatJalan);
        if (formData.siswa.dusun) parts.push(`Dsn. ${formData.siswa.dusun}`);
        if (formData.siswa.rtRw && formData.siswa.rtRw.replace(/\D/g, '').length > 0) parts.push(`RT/RW ${formData.siswa.rtRw}`);
        if (desaLabel) parts.push(`Ds/Kel. ${desaLabel}`);
        if (kecamatanLabel) parts.push(`${kecamatanLabel}`);
        if (kabupatenLabel) parts.push(kabupatenLabel);
        if (provinsiLabel) parts.push(provinsiLabel);
        if (formData.siswa.kodePos) parts.push(formData.siswa.kodePos);
        return parts.join(', ');
    }, [formData.siswa, villages, districts]);

    // --- MAPPING FIELD LAINNYA (untuk ayah, ibu, wali) ---
    function mapFieldLainnya(data: any, section: 'ayah'|'ibu'|'wali') {
      const result = { ...data };
      if (result.pendidikan === 'Lainnya') result.pendidikan = `Lainnya: ${result.pendidikanLainnya || ''}`;
      if (result.pekerjaan === 'Lainnya') result.pekerjaan = `Lainnya: ${result.pekerjaanLainnya || ''}`;
      if (section === 'wali' && result.hubungan === 'Lainnya (tuliskan)') result.hubungan = `Lainnya: ${result.hubunganLainnya || ''}`;
      return result;
    }
    // --- MAPPING MODA TRANSPORTASI ---
    function mapModaTransportasi(arr: string[], lainnyaText: string) {
      return arr.map(id => {
        const opt = modaTransportasiOptions.find(opt => opt.id === id);
        if (id === 'lainnya') return `Lainnya: ${lainnyaText || ''}`;
        return opt ? opt.label : id;
      });
    }

    // --- BENTUKKAN REGISTRATION UNTUK FORMULIRF4 ---
    const registration = React.useMemo(() => {
      return {
        ...formData,
        siswa: {
          ...formData.siswa,
          desaKelurahanLabel: desaLabel,
          kecamatanLabel: kecamatanLabel,
          kabupatenLabel: kabupatenLabel,
          provinsiLabel: provinsiLabel,
          fullAddress,
          modaTransportasiLabel: mapModaTransportasi(formData.siswa.modaTransportasi || [], formData.siswa.modaTransportasiLainnya || '').join(', '),
        },
        ayah: mapFieldLainnya(formData.ayah, 'ayah'),
        ibu: mapFieldLainnya(formData.ibu, 'ibu'),
        wali: mapFieldLainnya(formData.wali, 'wali'),
      };
    }, [formData, desaLabel, kecamatanLabel, kabupatenLabel, provinsiLabel, fullAddress, villages, districts]);

    const [isPdfPreviewOpen, setIsPdfPreviewOpen] = React.useState(false);
    const isMobile = useIsMobile();

    const handlePreview = async () => {
        if (isMobile) {
            setIsPdfPreviewOpen(true);
        } else {
            // Pastikan elemen preview sudah ada di DOM
            const element = document.getElementById('pdf-preview-html');
            if (element) {
                const blob = await generatePDF(element, 'FormulirF4.pdf');
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
            }
        }
    };

    return (
        <Card className="w-full shadow-lg">
            <CardHeader className="items-center bg-muted/50">
                <FileCheck2 className="w-8 h-8 mb-2 text-primary" />
                <CardTitle className="font-headline text-xl text-center">Review Data Pendaftaran</CardTitle>
                <CardDescription className="text-center pt-1">
                    Pastikan semua data yang Anda masukkan sudah benar sebelum mengirim.
                </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
                <Accordion type="multiple" defaultValue={['siswa', 'ayah', 'ibu', 'wali']} className="w-full">
                    <AccordionItem value="siswa">
                        <AccordionTrigger className="font-semibold">Data Identitas Siswa</AccordionTrigger>
                        <AccordionContent>{renderSectionData(formData.siswa, 'siswa')}</AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="ayah">
                        <AccordionTrigger className="font-semibold">Data Ayah</AccordionTrigger>
                        <AccordionContent>{renderSectionData(formData.ayah, 'ayah')}</AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="ibu">
                        <AccordionTrigger className="font-semibold">Data Ibu</AccordionTrigger>
                        <AccordionContent>{renderSectionData(formData.ibu, 'ibu')}</AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="wali">
                        <AccordionTrigger className="font-semibold">Data Wali</AccordionTrigger>
                        <AccordionContent>
                            {Object.values(formData.wali).every(v => v === '' || v === undefined || v === null)
                                ? <p className="text-sm text-muted-foreground italic">Data wali tidak diisi.</p>
                                : renderSectionData(formData.wali, 'wali')
                            }
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>

                <div className="mt-8 flex justify-center">
                    <Button type="button" onClick={handlePreview}>
                        🖨️ Lihat Pratinjau Cetak
                    </Button>
                </div>
                <PdfPreview
                    isOpen={isPdfPreviewOpen}
                    onClose={() => setIsPdfPreviewOpen(false)}
                    registration={registration}
                />
            </CardContent>
        </Card>
    );
};
