const postForm = document.getElementById('postForm')
const nameControl = document.getElementById('name')
const usernameControl = document.getElementById('username')
const emailControl = document.getElementById('email')
const userIdControl = document.getElementById('userId')
const spinner = document.getElementById('spinner');
const updateBtn = document.getElementById('updatebtn');
const addBtn = document.getElementById('Addbtn');


const BASE_URL = `https://jsonplaceholder.typicode.com`

const POSTS_URL = `${BASE_URL}/users`

const postContainer = document.getElementById('postContainer');

let postsArr=[]
function snackBar(msg,icon){
    swal.fire({
        title:msg,
        icon:icon,
        timer:3000
    })
}

const createPostCard = arr => {
    let result = ''
    for (let i = arr.length - 1; i >= 0; i--) {
        result += `
         <div class="col-md-4 mb-4" id="${arr[i].id}">
                 <div class="card h-100">
                     <div class="card-header">
                         <h3>${arr[i].name} ${arr[i].id}</h3>
                     </div>
                     <div class="card-body">
                     <h4 class="mb-4">${arr[i].username}</h4>
                     <h5>${arr[i].email}</h5>
                     </div>
                     <div class="card-footer d-flex justify-content-between">
                         <button onclick="onEdit(this)" class="btn btn-sm bg-primary">Edit</button>
                         <button onclick="onRemove(this)" class="btn btn-sm bg-danger">Remove</button>

                     </div>
                 </div>
             </div>
    
        
         `
        postContainer.innerHTML = result
    }

}

let xhr = new XMLHttpRequest()   // create a instance /object od XMLhttpRequest

xhr.open('GET', POSTS_URL, true) // bydefault value of 3rd argument is 'true'

xhr.send() //send request to server

xhr.onload = function () {
    console.log(xhr.status)
    if (xhr.status >= 200 && xhr.status < 299) {
        let postsArr = JSON.parse(xhr.response)
        createPostCard(postsArr)
    } else {
        console.log(`something went wrong`)
    }
}

fetchBlogs()

function fetchBlogs() {


    let xhr = new XMLHttpRequest()   // create a instance /object od XMLhttpRequest

    xhr.open('GET', POSTS_URL, true) // bydefault value of 3rd argument is 'true'

    xhr.send() //send request to server

    //we get the response from server (success or fail)
    //API success status== 200 to 299 (2xx)

    xhr.onload = function () {
        console.log(xhr.status)
        if (xhr.status >= 200 && xhr.status < 299) {
            let postsArr = JSON.parse(xhr.response)
            createPostCard(postsArr)
            spinner.classList.add('d-none')
        } else {
            console.log(`something went wrong`)
            spinner.classList.add('d-none')

        }

    }

}

function onPostSubmit(eve) {
    eve.preventDefault();

    let POST_OBJ = {
        name:nameControl.value,
        username:usernameControl.value,
        email:emailControl.value,
        userId: userIdControl.value
    }
    console.log(POST_OBJ);

    spinner.classList.remove('d-none')

    let xhr = new XMLHttpRequest()

    xhr.open('POST', POSTS_URL, true)

    xhr.send(JSON.stringify(POST_OBJ))

    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status <= 299) {
            postForm.reset()
            let res = JSON.parse(xhr.response)
            let col = document.createElement('div')
            col.className = 'col-md-4 mb-4'
            col.id = res.id;
            col.innerHTML = `
                 <div class="card h-100">
                     <div class="card-header">
                         <h3>${POST_OBJ.name}</h3>
                     </div>
                     <div class="card-body">
                     <h4 class="mb-4">${POST_OBJ.username}</h4>
                     <h5>${POST_OBJ.email}</h5>
                     </div>
                     <div class="card-footer d-flex justify-content-between">
                         <button onclick="onEdit(this)" class="btn btn-sm bg-primary">Edit</button>
                         <button onclick="onRemove(this)" class="btn btn-sm bg-danger">Remove</button>

                     </div>
                 </div>
             </div>
            
             `
            postContainer.prepend(col);
            spinner.classList.add('d-none')
            snackBar(`the new users with id ${res.id} is added successfully !!!`,'success')
        } else {
            console.log(`something went wrong`,'error')
        }
    }
}


function onEdit(ele) {
    let EDIT_ID = ele.closest('.col-md-4').id
    localStorage.setItem('EDIT_ID', EDIT_ID)
    let EDIT_URL =`${BASE_URL}/users/${EDIT_ID}`
    spinner.classList.remove('d-none')
    let xhr = new XMLHttpRequest()
    xhr.open('GET', EDIT_URL, true)
    xhr.send(null)

    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 299) {
            let postObj = JSON.parse(xhr.response)
            nameControl.value = postObj.name;
            usernameControl.value = postObj.username;
            emailControl.value=postObj.email
            userIdControl.value = postObj.userId;
            updateBtn.classList.remove('d-none')
            addBtn.classList.add('d-none')
            spinner.classList.add('d-none')
            snackBar(`the new users with id ${EDIT_ID} is patched successfully !!!`,'success')

        } else {
            spinner.classList.add('d-none')
        }

    }
    
}

function onPostUpdate() {
    let UPDATE_ID = localStorage.getItem('EDIT_ID')
    localStorage.removeItem('EDIT_ID')
    //GET UPDATED_OBJ

    let UPDATED_OBJ = {
        name: nameControl.value,
        username: usernameControl.value,
        email:emailControl.value,
        userId: userIdControl.value,
        id: UPDATE_ID
    }
    console.log(UPDATED_OBJ)
    let UPDATE_URL = `${BASE_URL}/users/${UPDATE_ID}`
    //api call
    //spinner show

    let xhr = new XMLHttpRequest()
    xhr.open('PATCH', UPDATE_URL, true)
    xhr.send(JSON.stringify(UPDATED_OBJ))

    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 299) {
            let res = JSON.parse(xhr.response)
            console.log(res)
            postForm.reset()
            let col = document.getElementById(UPDATE_ID)
            let h3 = col.querySelector('.card-header h3')
            let h4 = col.querySelector('.card-body h4')
            let h5 = col.querySelector('.card-body h5')
            h3.innerText = UPDATED_OBJ.name
            h4.innerText = UPDATED_OBJ.username
            h5.innerText=UPDATED_OBJ.email
            updateBtn.classList.add('d-none')
            addBtn.classList.remove('d-none')
            //spinner hide
            spinner.classList.add('d-none')
            snackBar(`the users with id ${UPDATE_ID} is updated successfully !!!`,'success')

        } else {
            console.log(err)

        }
    }

}

function onRemove(ele){
    swal.fire({
        title:`are you sure you want remove this users?`,
        showCancelButton:true,
        confirmButtonText:'Remove'
    }).then(result=>{
        console.log(result)
        if(result.isConfirmed){
            let REMOVE_ID = ele.closest('.col-md-4').id
            let REMOVE_URL=`${BASE_URL}/users/${REMOVE_ID}`
            spinner.classList.remove('d-none')
            let xhr = new XMLHttpRequest()

            xhr.open("DELETE",REMOVE_URL,true)

            xhr.send()

            xhr.onload=function(){
                if(xhr.status >=200 && xhr.status <=299){
                    //obj is removed from db
                    ele.closest('.col-md-4').remove()
                    snackBar(`The users with id ${REMOVE_ID},is removed successfully !!!`,'success')
                    spinner.classList.add('d-none')
                }else{
                    snackBar('something went wrong !!!')
                    //spinner hide
                    spinner.classList.add('d-none')
                }
            }
        }
    })
}







postForm.addEventListener("submit", onPostSubmit)
updateBtn.addEventListener("click", onPostUpdate)

