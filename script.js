function changeFontColor(color){
              document.getElementById('text').style.color=color
}

function changeBgColor(color){
    document.getElementById('text').style.backgroundImage=null
    document.getElementById('text').style.backgroundColor=color
}

function changeFontFamily(name){
    document.getElementById('text').sytyle.fontFamily=name
}

function changeBgImage(link){
    document.getElementById('text').style.backgroundImage= `url($(link))`
}