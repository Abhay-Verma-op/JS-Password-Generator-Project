let Female=["Kumkum","Shivani","Uma","Shruti","Khushi","Anshika", "Charu", "Richa"]
let Male=["Prashant","Chirag","Sushant","Deepanshu","Vidit","Bharvik or (Umesh)","Rahul","Yash"]

function crush(){
    let FemaleI=Math.floor(Math.random()*Female.length)
    let female=Female[FemaleI]
    let MaleI=Math.floor(Math.random()*Male.length)
    let male=Male[MaleI]
    return male + " ❤️   " + female
}
console.log(crush())