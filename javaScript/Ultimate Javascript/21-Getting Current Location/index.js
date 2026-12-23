const button = document.getElementById('get-current-Location')

function gotLocation(position){
 console.log(position)
}

function failedToGet(){
    console.log('there was some issue')
}
button.addEventListener('click',async ()=>{
       const result = navigator.geolocation.getCurrentPosition(gotLocation,failedToGet)
})

