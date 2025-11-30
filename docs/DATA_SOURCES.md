# Data Sources

The PC parts data used in this application is currently static and stored locally.

## Local Data

- **File**: `src/data/parts.ts`
- **Content**: A curated list of PC components including CPUs, GPUs, Motherboards, RAM, Storage, and Cases.
- **Structure**:
  ```typescript
  interface Part {
    id: string;
    name: string;
    price: number;
    type: PartType;
    image: string; // URL to image
    specs: { ... };
  }
  ```

## External Assets

- **Images**: Product images are sourced from public URLs or placeholder services.
- **Icons**: Icons are provided by libraries like `lucide-react` or similar.

## Future Data Integration

In the future, we plan to integrate with real-time pricing and availability APIs such as:
- PCPartPicker (unofficial APIs)
- Retailer APIs (Amazon, Newegg, etc.)
