class product{
    constructor(name,price){
        this.name = name
        this.price = price
    }
    display(){
        console.log("name:",this.name,"\nprice:",this.price)
    }
}
class book extends product{
    constructor(author, name, price){
        super(name, price)
        this.author = author
    }
    display(){
        super.display()
        console.log("Author:",this.author)
    }
}

class pen extends product{
    constructor(brand, name, price){
        super(name, price)
        this.brand = brand
    }
    display(){
        super.display()
        console.log("Brand:",this.brand)
    }
}

b1 = new book("Miyamoto Musashi","The Book of Five Rings",200)
b1.display()

p1 = new pen("cilo","renods",10)
p1.display()