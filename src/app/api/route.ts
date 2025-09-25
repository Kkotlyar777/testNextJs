import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
    const formData = await req.formData();

    const text = formData.get('text');
    const file = formData.get('file');

    const fileName = file instanceof File ? { name: file.name } : null;

    return NextResponse.json({
        text,
        file: fileName
    });
}
