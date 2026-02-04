export class User {
    private userId: string;
    private name: string;
    private email: string;

    constructor(userId: string, name: string, email: string) {
        this.userId = userId;
        this.name = name;
        this.email = email;
    }

   
    public getUserId(): string {
    return this.userId;
    }

    placeOrder(): void {
        // Megrendelés leadásának logikája
    }

    // További metódusok implementálása szükséges
}