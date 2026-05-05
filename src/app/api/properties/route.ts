import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');
    const city = searchParams.get('city');
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    const minArea = searchParams.get('minArea');
    const maxArea = searchParams.get('maxArea');
    const status = searchParams.get('status');
    const search = searchParams.get('search');
    const featured = searchParams.get('featured');

    const where: Record<string, unknown> = {};

    if (type && type !== 'all') {
      where.type = type;
    }
    if (city && city !== 'all') {
      where.city = city;
    }
    if (status && status !== 'all') {
      where.status = status;
    }
    if (featured === 'true') {
      where.featured = true;
    }
    if (minPrice || maxPrice) {
      where.price = {
        ...(minPrice ? { gte: parseFloat(minPrice) } : {}),
        ...(maxPrice ? { lte: parseFloat(maxPrice) } : {}),
      };
    }
    if (minArea || maxArea) {
      where.area = {
        ...(minArea ? { gte: parseFloat(minArea) } : {}),
        ...(maxArea ? { lte: parseFloat(maxArea) } : {}),
      };
    }
    if (search) {
      where.OR = [
        { title: { contains: search } },
        { location: { contains: search } },
        { city: { contains: search } },
        { description: { contains: search } },
      ];
    }

    const properties = await db.property.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    const cities = await db.property.findMany({
      select: { city: true },
      distinct: ['city'],
    });

    return NextResponse.json({
      properties,
      cities: cities.map((c) => c.city),
    });
  } catch (error) {
    console.error('Error fetching properties:', error);
    return NextResponse.json(
      { error: 'Failed to fetch properties' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const property = await db.property.create({
      data: {
        title: body.title,
        type: body.type,
        location: body.location,
        city: body.city,
        price: body.price,
        area: body.area,
        bedrooms: body.bedrooms || null,
        bathrooms: body.bathrooms || null,
        description: body.description,
        image: body.image,
        featured: body.featured || false,
        status: body.status || 'available',
        amenities: body.amenities || null,
        facing: body.facing || null,
        reraId: body.reraId || null,
      },
    });

    return NextResponse.json(property, { status: 201 });
  } catch (error) {
    console.error('Error creating property:', error);
    return NextResponse.json(
      { error: 'Failed to create property' },
      { status: 500 }
    );
  }
}
