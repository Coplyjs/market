var data

function getInfo(){
    const savedData = JSON.parse(localStorage.getItem("data"))

    if(savedData !== null){
        data = savedData
        console.log(data)
    }
}

window.onload = getInfo()