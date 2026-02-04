var OrderStatus;
(function (OrderStatus) {
    OrderStatus["New"] = "\u00DAj";
    OrderStatus["Processing"] = "Feldolgoz\u00E1s alatt";
    OrderStatus["Delivered"] = "Kisz\u00E1ll\u00EDtva";
})(OrderStatus || (OrderStatus = {}));
export class Order {
    constructor(orderId, products) {
        this.orderId = orderId;
        this.products = products;
        this.status = OrderStatus.New;
    }
    getOrderDetails() {
        const productDetails = this.products.map(p => p.getProductInfo()).join("; ");
        return `Order [ID: ${this.orderId}, Status: ${this.status}, Products: [${productDetails}]]`;
    }
}
