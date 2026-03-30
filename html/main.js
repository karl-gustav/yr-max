var IMG_URL = 'https://yr-svg.ffail.win/10-1025968';

var img = document.getElementById('weather-img');
var date = document.getElementById('date');

function updateImage() {
    date.innerHTML = new Date().toISOString();
    img.src = IMG_URL + '?' + new Date().getTime();
}

updateImage();

schedule.addAndRun('*:59:00', function() {
    updateImage();
});

schedule.add('*:*:30', function() {
    if (!img.complete) {
        console.log(new Date().toISOString() + ' Yr image not loaded, trying again');
        updateImage();
    }
});
