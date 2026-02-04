import { Product } from "./product.js";
export { Product };
import { Order } from "./order.js";
export { Order };
import { User } from "./user.js";
export { User };
import { InventoryService} from "../services/inventoryService.js";
export { InventoryService };
import {UserService} from "../services/userService.js";
export {UserService};


let product1 = new Product(1, 'Laptop', 250000, 'A high-performance laptop', true);
console.log(product1.getProductInfo());
console.log(product1.getAvailabilityStatus());

let order1 = new Order('ORD123', [product1]);
console.log(order1.getOrderDetails());

let user1 = new User('USER456', 'Kiss István', 'macko79@yahoo.com');
console.log(`User [ID: ${user1['userId']}, Name: ${user1['name']}, Email: ${user1['email']}]`);

let inventoryService1 = new InventoryService();
inventoryService1.addProduct(product1);


