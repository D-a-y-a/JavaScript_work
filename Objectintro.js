class Student{
    eat(){
        console.log("eating")
    }
    sleep(){
        console.log("sleeping")
    }
    code(){
        console.log("coding")
    }
}
s1 = new Student()
s2 = new Student()

s1.eat()

class course{
    java(){
        console.log(this.name,"JAVA COURSE")
    }
    python(a){
        console.log(a,"PYthon Course")
    }
}
c1 = new course()
c1.name = "Sagar"
c1.java()
c2 = new course()
c2.python("Stake")

