# Downloads & Resources

This directory contains downloadable property brochures, floor plans, and other resources.

## How to Add Files

1. Place your PDF files in this directory
2. Reference them in `content/properties.json` using paths like `/downloads/filename.pdf`

## File Naming Convention

Use descriptive, lowercase filenames with hyphens:

- `villa-1-brochure.pdf` — Property brochure
- `villa-1-floorplan.pdf` — Floor plan document
- `apartment-1-brochure.pdf` — Apartment brochure

## Supported Formats

- **PDF** — Recommended for brochures and floor plans
- **PNG/JPG** — For high-resolution floor plan images

## Referencing in properties.json

In the property object, add these optional fields:

```json
{
  "brochureUrl": "/downloads/villa-1-brochure.pdf",
  "floorPlanUrl": "/downloads/villa-1-floorplan.pdf"
}
```

Set to `null` if the resource is not available for a property.
