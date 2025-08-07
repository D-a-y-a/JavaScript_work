class Employee{
    constructor(name,id){
        this.name = name
        this.id = id
    }
    work(){
        console.log("employee is working")
    }
}

class developer extends Employee{
    developing(){
        console.log("Developper is working")
    }
    getinfo(){
        console.log(this.name,this.id)
    }
}
class tester extends Employee{
    testing(){
        console.log("Tester is working")
    }
    getinfo(){
        console.log(this.name,this.id)
    }
}

e1 = new Employee("sagar",1)
d1 = new developer("daya",2)
d1.getinfo()


