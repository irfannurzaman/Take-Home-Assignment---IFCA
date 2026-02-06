export class Customer {
    constructor(
        public readonly id: string | undefined,
        public readonly name: string,
        public readonly email: string,
        public readonly city: string,
        public readonly createdAt?: Date,
    ) { }
}
