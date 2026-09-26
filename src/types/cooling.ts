export type Cooling = {
    id: string;
    name: string;
    brand: string;
    type: "Air" | "AIO";
    supportedSockets: string[];
    height: number | null;
    radiatorSize: number | null;
    price: number;
}