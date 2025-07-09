import { NextResponse } from 'next/server';
import villages from '@/data/wilayah/villages.json';

type Village = {
  code: string;
  district_code: string;
  name: string;
  postal_code: string;
};

export async function GET(
  request: Request,
  { params }: { params: { districtCode: string } }
) {
  const districtCode = params.districtCode;
  if (!districtCode) {
    return NextResponse.json({ error: 'District code is required' }, { status: 400 });
  }

  const filteredVillages = (villages as Village[]).filter(
    (v) => v.district_code === districtCode
  );

  return NextResponse.json(filteredVillages);
}
