URL = window.URL || window.webkitURL;

const btn = document.getElementById("predict-btn")
const cv = document.getElementById("image-canvas")
const image = document.getElementById("retinal-image")

const ctx = cv.getContext("2d", {willReadFrequently:true})


image.onchange = function(e) {

    if(!e) return;

    var file = e.target.files[0],                  // reference first file BLOB
        url = URL.createObjectURL(file),           // create an Object URL
        img = new Image();                         // create a temp. image object
        
    img.onload = function() {                    // handle async image loading
        URL.revokeObjectURL(this.src);             // free memory held by Object URL
        ctx.drawImage(this, 0, 0, cv.width, cv.height);

    };

    img.src = url;                               // start convertion file to image
};


btn.addEventListener("click", (e) => {
    prediction.innerHTML = "..."
    let idata = ctx.getImageData(0, 0, cv.width, cv.height).data;

    let rgbcolors = [[],[],[]];
	let i = 0;
	while(i<cv.height*cv.width) {
		rgbcolors[0].push(((idata[i*4+0]/255)-0.485)/0.229);
		rgbcolors[1].push(((idata[i*4+1]/255)-0.456)/0.224);
		rgbcolors[2].push(((idata[i*4+2]/255)-0.406)/0.225);
        i++;
    }
    let data = rgbcolors[0].concat(rgbcolors[1]);
    data = data.concat(rgbcolors[2]);

    e.preventDefault();
    fetch("http://localhost:3000/predict", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({'data':data})
    }).then((response) => {
        response.json().then((data) => {
            console.log(data);
            prediction.innerHTML = (data['prediction']=="Normal" ? "You may be Normal" : ("You may have "+data['prediction']));
        })
    })
})
