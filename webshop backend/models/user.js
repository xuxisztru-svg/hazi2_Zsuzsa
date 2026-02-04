export class User {
    constructor(userId, name, email) {
        this.userId = userId;
        this.name = name;
        this.email = email;
    }
    getUserId() {
        return this.userId;
    }
    placeOrder() {
        // Megrendelés leadásának logikája
    }
}
