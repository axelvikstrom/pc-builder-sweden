export type Motherboard =
    {
        id: string;
        name: string;
        brand: string;

        socket: string;
        formFactor: string;

        widthMm: number;
        heightMm: number;

        ramType: string;
        ramSlots: number;
        maxRam: number;

        m2Slots: number;
        sataPorts: number;

        price: number;
    };