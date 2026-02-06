export class OrderItem {
    constructor(
        public readonly id: string | undefined,
        public readonly orderId: string,
        public readonly productId: string,
        public readonly quantity: number,
        public readonly unitPrice: number,
    ) { }
}
