export class User {
  constructor(
    public readonly id: string | undefined,
    public readonly username: string,
    public readonly email: string,
    public readonly password?: string,
    public readonly createdAt?: Date,
  ) {}
}
