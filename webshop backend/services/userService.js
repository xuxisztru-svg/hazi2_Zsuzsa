import { User } from "../models/user.js";
import { Order } from "../models/order.js";
export class UserService {
    constructor(inventoryService) {
        this.users = [];
        this.inventoryService = inventoryService;
    }
    createUser(userId, name, email) {
        const newUser = new User(userId, name, email);
        this.users.push(newUser);
        return newUser;
    }
    placeOrder(userId, productIds) {
        const user = this.users.find(user => user.getUserId() === userId);
        if (!user) {
            console.error('User not found');
            return null;
        }
        const products = [];
        for (const productId of productIds) {
            const product = this.inventoryService.findProductById(productId);
            if (product) {
                products.push(product);
            }
            else {
                console.error(`Product with ID ${productId} not found`);
                return null;
            }
        }
        if (products.length === 0) {
            console.error('No products found for the order');
            return null;
        }
        const order = new Order(this.generateOrderId(), products);
        user.placeOrder(); // Itt feltételezzük, hogy a User osztály rendelkezik egy placeOrder metódussal
        return order;
    }
    generateOrderId() {
        return `order-${Math.random().toString(36).substring(2, 9)}`;
    }
}
