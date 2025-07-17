// Tipe props lokal agar tidak error import
import { format, parse, isValid } from 'date-fns';
import { id } from 'date-fns/locale';

interface FormulirF4Props {
  registration: any; // Gunakan 'any' atau sesuaikan dengan struktur data yang dipakai di project Anda
}

export function FormulirF4({ registration }: FormulirF4Props) {
  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const parsedDate = parse(dateString, "dd/MM/yyyy", new Date());
    if (isValid(parsedDate)) {
        return format(parsedDate, "dd MMMM yyyy", { locale: id });
    }
    return dateString; // fallback to original string if parsing fails
  };

  const currentDate = new Date().toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const getTempatTanggalLahir = () => {
    const tempat = registration.siswa.tempatLahir;
    const tanggal = registration.siswa.tanggalLahir;

    if (!tempat && !tanggal) return "";
    
    const parts: string[] = [];
    if (tempat) parts.push(tempat);
    if (tanggal) parts.push(formatDate(tanggal));

    return parts.join(", ");
  };


  // Helper untuk alamat lengkap (fullAddress)
  const getFullAddress = () => {
    const s = registration.siswa;
    const parts: string[] = [];
    if (s.alamatJalan) parts.push(s.alamatJalan);
    if (s.dusun) parts.push(`Dsn. ${s.dusun}`);
    if (s.rtRw && s.rtRw.replace(/\D/g, '').length > 0) parts.push(`RT/RW ${s.rtRw}`);
    if (s.desaKelurahanLabel) parts.push(`Ds/Kel. ${s.desaKelurahanLabel}`);
    if (s.kecamatanLabel) parts.push(`${s.kecamatanLabel}`);
    if (s.kabupatenLabel) parts.push(s.kabupatenLabel);
    if (s.provinsiLabel) parts.push(s.provinsiLabel);
    if (s.kodePos) parts.push(s.kodePos);
    return parts.join(", ");
  };

  const getNomorTelepon = (nomor: string | undefined | null) => {
    if (!nomor || !nomor.trim()) return "";
    return nomor;
  };

  return (
    <div
      className="f4-page px-[1.25cm] py-[1.25cm] font-serif text-[11pt] text-black leading-tight bg-white"
      style={{
        width: "210mm",
        minHeight: "330mm",
        margin: 0,
        boxShadow: "none",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Kop Formulir */}
      <div className="flex justify-between items-start w-full">
        <img
          src="https://ik.imagekit.io/mimawaru/logo-nu-hitam.png"
          alt="Logo"
          className="w-20 h-20 object-contain"
        />
        <div className="text-center w-full -ml-20">
          <h1 className="text-sm font-bold uppercase">Lembaga Pendidikan Ma'arif NU</h1>
          <h2 className="text-sm font-bold uppercase">Madrasah Ibtidaiyah "Roudlotut Tholibin"</h2>
          <p className="text-sm font-bold uppercase">Status: Terakreditasi A (Unggul) - NSM: 111235240439</p>
          <p className="text-sm uppercase">Warukulon – Pucuk – Lamongan</p>
          <p className="text-sm font-medium mt-0.5">AKTE NOTARIS: Kemenkumham RI, Nomor AHU-119.AH.01.08.Tahun 2013</p>
          <p className="text-sm">Alamat: Jl. Pendidikan 59 Warukulon Pucuk Lamongan 62257</p>
          <div className="border-t-4 border-black mt-1 w-full"></div>
        </div>
      </div>
      {/* Judul Formulir */}
      <div className="text-center mt-2 mb-2">
        <h2 className="text-sm font-bold uppercase">Formulir Pendaftaran SPMB</h2>
        <h3 className="text-sm font-bold uppercase">Madrasah Ibtidaiyah "Roudlotut Tholibin"</h3>
        <p className="text-sm uppercase">Tahun Ajaran 2025/2026</p>
      </div>
      {/* Data Formulir */}
      <main className="space-y-4">
        {/* A. Identitas Siswa */}
        <section className="mb-2">
          <div className="mb-1">
            <h3 className="font-bold text-base uppercase mb-0.5">A. Identitas Siswa</h3>
            <div className="border-t border-gray-400"></div>
          </div>
          <table className="w-full text-sm">
            <tbody>
              <tr>
                <td className="align-top w-[30%] py-0.5">Nama Lengkap</td>
                <td className="align-top w-2 py-0.5">:</td>
                <td className="align-top py-0.5 border-b border-dotted border-black">{registration.siswa.namaLengkap}</td>
              </tr>
              <tr>
                <td className="align-top w-[30%] py-0.5">Nama Panggilan</td>
                <td className="align-top w-2 py-0.5">:</td>
                <td className="align-top py-0.5 border-b border-dotted border-black">{registration.siswa.namaPanggilan}</td>
              </tr>
              <tr>
                <td className="align-top w-[30%] py-0.5">Jenis Kelamin</td>
                <td className="align-top w-2 py-0.5">:</td>
                <td className="align-top py-0.5 border-b border-dotted border-black">{registration.siswa.jenisKelamin}</td>
              </tr>
              <tr>
                <td className="align-top w-[30%] py-0.5">NISN</td>
                <td className="align-top w-2 py-0.5">:</td>
                <td className="align-top py-0.5 border-b border-dotted border-black">{registration.siswa.nisn}</td>
              </tr>
              <tr>
                <td className="align-top w-[30%] py-0.5">NIK Siswa</td>
                <td className="align-top w-2 py-0.5">:</td>
                <td className="align-top py-0.5 border-b border-dotted border-black">{registration.siswa.nikSiswa}</td>
              </tr>
              <tr>
                <td className="align-top w-[30%] py-0.5">Tempat, Tanggal Lahir</td>
                <td className="align-top w-2 py-0.5">:</td>
                <td className="align-top py-0.5 border-b border-dotted border-black">{getTempatTanggalLahir() || '-'}</td>
              </tr>
              <tr>
                <td className="align-top w-[30%] py-0.5">Agama</td>
                <td className="align-top w-2 py-0.5">:</td>
                <td className="align-top py-0.5 border-b border-dotted border-black">{registration.siswa.agama}</td>
              </tr>
              <tr>
                <td className="align-top w-[30%] py-0.5">Anak Ke-</td>
                <td className="align-top w-2 py-0.5">:</td>
                <td className="align-top py-0.5 border-b border-dotted border-black">{registration.siswa.anakKe}</td>
              </tr>
              <tr>
                <td className="align-top w-[30%] py-0.5">Jumlah Saudara Kandung</td>
                <td className="align-top w-2 py-0.5">:</td>
                <td className="align-top py-0.5 border-b border-dotted border-black">{registration.siswa.jumlahSaudaraKandung}</td>
              </tr>
              <tr>
                <td className="align-top w-[30%] py-0.5">Tempat Tinggal</td>
                <td className="align-top w-2 py-0.5">:</td>
                <td className="align-top py-0.5 border-b border-dotted border-black">{registration.siswa.tempatTinggal}</td>
              </tr>
              <tr>
                <td className="align-top w-[30%] py-0.5">Alamat Lengkap</td>
                <td className="align-top w-2 py-0.5">:</td>
                <td className="align-top py-0.5 border-b border-dotted border-black">{getFullAddress() || '-'}</td>
              </tr>
              <tr>
                <td className="align-top w-[30%] py-0.5">Moda Transportasi</td>
                <td className="align-top w-2 py-0.5">:</td>
                <td className="align-top py-0.5 border-b border-dotted border-black">{registration.siswa.modaTransportasiLabel || (Array.isArray(registration.siswa.modaTransportasi) ? registration.siswa.modaTransportasi.join(', ') : '-')}</td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* B. Identitas Ayah & C. Identitas Ibu */}
        <div className="grid grid-cols-2 gap-3">
          <section className="mb-2">
            <div className="mb-1">
              <h3 className="font-bold text-base uppercase mb-0.5">B. Identitas Ayah</h3>
              <div className="border-t border-gray-400"></div>
            </div>
            <table className="w-full text-sm">
              <tbody>
                <tr>
                  <td className="align-top w-[30%] py-0.5">Nama</td>
                  <td className="align-top w-2 py-0.5">:</td>
                  <td className="align-top py-0.5 border-b border-dotted border-black">
                    {registration.ayah.nama}
                    {registration.ayah.isDeceased ? " (Alm.)" : ""}
                  </td>
                </tr>
                <tr>
                  <td className="align-top w-[30%] py-0.5">NIK</td>
                  <td className="align-top w-2 py-0.5">:</td>
                  <td className="align-top py-0.5 border-b border-dotted border-black">
                    {registration.ayah.nik}
                  </td>
                </tr>
                <tr>
                  <td className="align-top w-[30%] py-0.5">Tahun Lahir</td>
                  <td className="align-top w-2 py-0.5">:</td>
                  <td className="align-top py-0.5 border-b border-dotted border-black">
                    {registration.ayah.tahunLahir}
                  </td>
                </tr>
                <tr>
                  <td className="align-top w-[30%] py-0.5">Pendidikan</td>
                  <td className="align-top w-2 py-0.5">:</td>
                  <td className="align-top py-0.5 border-b border-dotted border-black">
                    {registration.ayah.pendidikan}
                  </td>
                </tr>
                <tr>
                  <td className="align-top w-[30%] py-0.5">Pekerjaan</td>
                  <td className="align-top w-2 py-0.5">:</td>
                  <td className="align-top py-0.5 border-b border-dotted border-black">
                    {registration.ayah.pekerjaan}
                  </td>
                </tr>
                <tr>
                  <td className="align-top w-[30%] py-0.5">Penghasilan</td>
                  <td className="align-top w-2 py-0.5">:</td>
                  <td className="align-top py-0.5 border-b border-dotted border-black">
                    {registration.ayah.penghasilan}
                  </td>
                </tr>
                <tr>
                  <td className="align-top w-[30%] py-0.5">Nomor HP</td>
                  <td className="align-top w-2 py-0.5">:</td>
                  <td className="align-top py-0.5 border-b border-dotted border-black">
                     {getNomorTelepon(registration.ayah.nomorTelepon) || '-'}
                  </td>
                </tr>
              </tbody>
            </table>
          </section>

          <section className="mb-2">
            <div className="mb-1">
              <h3 className="font-bold text-base uppercase mb-0.5">C. Identitas Ibu</h3>
              <div className="border-t border-gray-400"></div>
            </div>
            <table className="w-full text-sm">
              <tbody>
                <tr>
                  <td className="align-top w-[30%] py-0.5">Nama</td>
                  <td className="align-top w-2 py-0.5">:</td>
                  <td className="align-top py-0.5 border-b border-dotted border-black">
                    {registration.ibu.nama}
                    {registration.ibu.isDeceased ? " (Almh.)" : ""}
                  </td>
                </tr>
                <tr>
                  <td className="align-top w-[30%] py-0.5">NIK</td>
                  <td className="align-top w-2 py-0.5">:</td>
                  <td className="align-top py-0.5 border-b border-dotted border-black">
                    {registration.ibu.nik}
                  </td>
                </tr>
                <tr>
                  <td className="align-top w-[30%] py-0.5">Tahun Lahir</td>
                  <td className="align-top w-2 py-0.5">:</td>
                  <td className="align-top py-0.5 border-b border-dotted border-black">
                    {registration.ibu.tahunLahir}
                  </td>
                </tr>
                <tr>
                  <td className="align-top w-[30%] py-0.5">Pendidikan</td>
                  <td className="align-top w-2 py-0.5">:</td>
                  <td className="align-top py-0.5 border-b border-dotted border-black">
                    {registration.ibu.pendidikan}
                  </td>
                </tr>
                <tr>
                  <td className="align-top w-[30%] py-0.5">Pekerjaan</td>
                  <td className="align-top w-2 py-0.5">:</td>
                  <td className="align-top py-0.5 border-b border-dotted border-black">
                    {registration.ibu.pekerjaan}
                  </td>
                </tr>
                <tr>
                  <td className="align-top w-[30%] py-0.5">Penghasilan</td>
                  <td className="align-top w-2 py-0.5">:</td>
                  <td className="align-top py-0.5 border-b border-dotted border-black">
                    {registration.ibu.penghasilan}
                  </td>
                </tr>
                <tr>
                  <td className="align-top w-[30%] py-0.5">Nomor HP</td>
                  <td className="align-top w-2 py-0.5">:</td>
                  <td className="align-top py-0.5 border-b border-dotted border-black">
                    {getNomorTelepon(registration.ibu.nomorTelepon) || '-'}
                  </td>
                </tr>
              </tbody>
            </table>
          </section>
        </div>

        {/* D. Identitas Wali - 2 kolom */}
        <section className="mb-2">
          <div className="mb-1">
            <h3 className="font-bold text-base uppercase mb-0.5">D. Identitas Wali</h3>
            <div className="border-t border-gray-400"></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {/* Kolom kiri */}
            <table className="w-full text-sm">
              <tbody>
                <tr>
                  <td className="align-top w-[30%] py-0.5">Nama</td>
                  <td className="align-top w-2 py-0.5">:</td>
                  <td className="align-top py-0.5 border-b border-dotted border-black">{registration.wali.nama}</td>
                </tr>
                <tr>
                  <td className="align-top w-[30%] py-0.5">NIK</td>
                  <td className="align-top w-2 py-0.5">:</td>
                  <td className="align-top py-0.5 border-b border-dotted border-black">{registration.wali.nik}</td>
                </tr>
                <tr>
                  <td className="align-top w-[30%] py-0.5">Tahun Lahir</td>
                  <td className="align-top w-2 py-0.5">:</td>
                  <td className="align-top py-0.5 border-b border-dotted border-black">{registration.wali.tahunLahir}</td>
                </tr>
                <tr>
                  <td className="align-top w-[30%] py-0.5">Hubungan</td>
                  <td className="align-top w-2 py-0.5">:</td>
                  <td className="align-top py-0.5 border-b border-dotted border-black">{registration.wali.hubungan}</td>
                </tr>
              </tbody>
            </table>
            {/* Kolom kanan */}
            <table className="w-full text-sm">
              <tbody>
                <tr>
                  <td className="align-top w-[30%] py-0.5">Pendidikan</td>
                  <td className="align-top w-2 py-0.5">:</td>
                  <td className="align-top py-0.5 border-b border-dotted border-black">{registration.wali.pendidikan}</td>
                </tr>
                <tr>
                  <td className="align-top w-[30%] py-0.5">Pekerjaan</td>
                  <td className="align-top w-2 py-0.5">:</td>
                  <td className="align-top py-0.5 border-b border-dotted border-black">{registration.wali.pekerjaan}</td>
                </tr>
                <tr>
                  <td className="align-top w-[30%] py-0.5">Penghasilan</td>
                  <td className="align-top w-2 py-0.5">:</td>
                  <td className="align-top py-0.5 border-b border-dotted border-black">{registration.wali.penghasilan}</td>
                </tr>
                <tr>
                  <td className="align-top w-[30%] py-0.5">Nomor HP</td>
                  <td className="align-top w-2 py-0.5">:</td>
                  <td className="align-top py-0.5 border-b border-dotted border-black">{getNomorTelepon(registration.wali.nomorTelepon) || '-'}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Tanda Tangan */}
        <div className="flex justify-between items-end pt-8 px-[1cm]">
          <div className="text-center">
            <p className="m-0">Panitia SPMB 2025</p>
            <div style={{ height: "2cm" }}></div>
            <div>....................................................</div>
          </div>
          <div className="text-center">
            <p className="m-0">Lamongan, {currentDate}</p>
            <p className="m-0">Orang Tua/Wali Murid</p>
            <div style={{ height: "2cm" }}></div>
            <div>....................................................</div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default FormulirF4;
