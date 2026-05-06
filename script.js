let usernameInput=document.getElementById("usernameInput")
let searchBtn=document.getElementById("searchBtn")
let userName=document.getElementById("userName")
let userBio=document.getElementById("userBio")
let userRepos=document.getElementById("userRepos")

async function githubFinder(params) {
    searchBtn.addEventListener("click",async()=>{
        try{
        let nameInput=usernameInput.value
        let response=await fetch("https://api.github.com/users/"+nameInput)
        let githubData=await response.json()
      const card= document.querySelector(".card")
        // user github avatar
       let userAvatar=document.getElementById("userAvatar").src=githubData.avatar_url
    
    //    users github username
       let gather=githubData.name
       if(!gather){
        userName.innerHTML="<h2>user not found</h2>"
        return;
       }else{
          userName.textContent=gather;
       }
        

        // users github bio
        let githubBio=githubData.bio;
       if(!githubBio){
        userBio.innerHTML="<p>Bio Not Avilable</p>"
        return;
       }else{
        userBio.textContent=githubBio
       }
       
        // user repos count
        
         let myRepo=githubData.public_repos;
             userRepos.textContent="Total Repositories "+myRepo
                console.log(myRepo)
            

        }catch(e){
          
              console.log(e,"error")
        }
        usernameInput.value="" 
    })
}
githubFinder()