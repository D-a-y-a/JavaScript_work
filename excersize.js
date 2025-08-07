class Emp{
    constructor(name,id,salary){
        this.e_name = name
        this.e_id = id
        this.e_salary = salary
    }
    work(){
        console.log("Working")
    }
    code(){
        console.log("codeing")
    }
    getinfo(){
        console.log(this.e_name,this.e_id,this.e_salary)
    }
}
e1 = new Emp("samgr",1,100000)
e1.work()
e1.code()
e1.getinfo()