export class Product {

    public _id: number;
    public _name: string;
    public _price: number;
    public _description?: string;
    private _availabilityStatus?: boolean;

    constructor(public id: number, public name: string, public price: number, public description?: string, availabilityStatus?: boolean) {
        this._id = id;
        this._name = name;
        this._price = price;
        this._description = description;
        this._availabilityStatus = availabilityStatus;
    }

    getProductInfo(): string {
        return `Product [ID: ${this.id}, Name: ${this.name}, Price: $${this.price.toFixed(2)}${this.description ? ', Description: ' + this.description : ''}${this._availabilityStatus !== undefined ? ', Available: ' + this._availabilityStatus : ''}]`;
    }

    getAvailabilityStatus(): string {
        if (this._availabilityStatus === undefined) {
            return 'Availability status not set';
        } else {
            return this._availabilityStatus ? 'In Stock' : 'Out of Stock';
        }

    }

}

let product = new Product(1, 'Laptop', 250000, 'A high-performance laptop', true);
console.log(product.getProductInfo());
console.log(product.getAvailabilityStatus());
