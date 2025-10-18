export class User {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly name?: string
  ) {
    if (!email) throw new Error('User must have an email');
  }
}
