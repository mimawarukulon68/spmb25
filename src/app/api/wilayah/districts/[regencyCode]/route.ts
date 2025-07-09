import { NextResponse } from 'next/server';
import districts from '@/data/wilayah/districts.json';

type District = {
  code: string;
  regency_code: string;
  name: string;
};

export async function GET(
  request: Request,
  { params }: { params: { regencyCode: string } }
) {
  const regencyCode = params.regencyCode;
  if (!regencyCode) {
    return NextResponse.json({ error: 'Regency code is required' }, { status: 400 });
  }

  const filteredDistricts = (districts as District[]).filter(
    (d) => d.regency_code === regencyCode
  );

  return NextResponse.json(filteredDistricts);
}
