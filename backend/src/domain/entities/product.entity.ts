export class Product {
    constructor(
        public readonly id: string | undefined,
        public readonly name: string,
        public readonly category: string,
        public readonly price: number,
        public readonly createdAt?: Date,
    ) { }
}
