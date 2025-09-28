class Etudiant {
    constructor(nom,note){
        this.nom = nom
        this.note=note
    }
    getMention=()=>{
        if(this.note>=16){
            console.log("tres bien")
        }else if(this.note>=14){
            console.log("bien")
        }else if(this.note>=10){
            console.log("passable")
        }else{
            console.log("échec")
        }
    }
}

let e1=new Etudiant("ali",15)
e1.getMention()