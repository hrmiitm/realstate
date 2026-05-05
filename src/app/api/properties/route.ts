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

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...data } = body;

    if (!id) {
      return NextResponse.json(
        { error: 'Property id is required' },
        { status: 400 }
      );
    }

    const existing = await db.property.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json(
        { error: 'Property not found' },
        { status: 404 }
      );
    }

    const property = await db.property.update({
      where: { id },
      data: {
        ...(data.title !== undefined && { title: data.title }),
        ...(data.type !== undefined && { type: data.type }),
        ...(data.location !== undefined && { location: data.location }),
        ...(data.city !== undefined && { city: data.city }),
        ...(data.price !== undefined && { price: data.price }),
        ...(data.area !== undefined && { area: data.area }),
        ...(data.bedrooms !== undefined && { bedrooms: data.bedrooms || null }),
        ...(data.bathrooms !== undefined && { bathrooms: data.bathrooms || null }),
        ...(data.description !== undefined && { description: data.description }),
        ...(data.image !== undefined && { image: data.image }),
        ...(data.featured !== undefined && { featured: data.featured }),
        ...(data.status !== undefined && { status: data.status }),
        ...(data.amenities !== undefined && { amenities: data.amenities || null }),
        ...(data.facing !== undefined && { facing: data.facing || null }),
        ...(data.reraId !== undefined && { reraId: data.reraId || null }),
      },
    });

    return NextResponse.json(property);
  } catch (error) {
    console.error('Error updating property:', error);
    return NextResponse.json(
      { error: 'Failed to update property' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json(
        { error: 'Property id is required' },
        { status: 400 }
      );
    }

    const existing = await db.property.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json(
        { error: 'Property not found' },
        { status: 404 }
      );
    }

    await db.property.delete({ where: { id } });

    return NextResponse.json({ message: 'Property deleted successfully' });
  } catch (error) {
    console.error('Error deleting property:', error);
    return NextResponse.json(
      { error: 'Failed to delete property' },
      { status: 500 }
    );
  }
}
