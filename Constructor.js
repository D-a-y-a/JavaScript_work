class Student{
    constructor(name, id, paid_amt){
        this.S_name = name
        this.s_id = id
        this.s_paid_amt = paid_amt
    }
    java(){
        console.log(this.S_name,this.s_id,this.s_paid_amt,"for java course")
        this.this()
    }
    python(){
        console.log(this.S_name,this.s_id,this.s_paid_amt,"for Python course")
    }
    this(){
        console.log(this)
    }
    
}
s1 = new Student("Sagar",101,25000)
s1.python()
s2 = new Student("Pramod",102,24000)
s2.java()
s1.this()
console.log(s1)

// function constructer (this also works like class constuctor) 
const list = function(data, next = null){
    this.data = data
    this.next = next
}
const node = new list(100)
console.log(node.data);