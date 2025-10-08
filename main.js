let vaqt = document.getElementById('vaqt')


function saidjon(){

    
    
    
    let date = new Date()
    
    let today = date.getDate()  < 10 ? '0' +  date.getDate() : date.getDate()  
    
    let month = date.getMonth()  +1

    let year = date.getFullYear()
     
    let hours = date.getHours()    < 10 ? '0' + date.getHours() :  date.getHours()
    
    let minut = date.getMinutes()    < 10 ? '0' +  date.getMinutes()  :  date.getMinutes() 
    
    let secound = date.getSeconds() < 10 ? '0' +  date.getSeconds() :  date.getSeconds()  
 
    vaqt.innerHTML = `<h1> ${today}.0${month}.${year} </h1>
    <h2> ${hours}:${minut}:${secound} </h2>`
    

}



setInterval(()=>{
    saidjon()
    
 }, 1000)


 let internet = false

 internet ? console.log('internet bor') : console.log('internet yoq')
 




//  }, 1000)
//  setTimeout(()=>{
// clearTimeout(saidjon)
//  }, 5000)







