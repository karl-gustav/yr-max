(function() {
    var dayNames = ["Søndag", "Mandag", "Tirsdag", "Onsdag", "Torsdag", "Fredag", "Lørdag"];

    var id = (location.search.match(/id=(\d+-\d+)/) || 0)[1];

    if (!id) {
        document.write('You need to navigate to <a href="https://www.yr.no">yr.no</a> and click on where you want the weather from.<br>'
            + 'Then from a ULR like this https://www.yr.no/nb/værvarsel/daglig-tabell/10-1025968/Norge/Rogaland/Haugesund/Lillesveiven you want the 10-1025968 ID<br>'
            + 'Then you write that ID in this page like so: <a href="https://max-yr.ffail.win?9id=10-1025968">https://max-yr.ffail.win?id=10-1025968</a>.');
        return;
    }

    var img = document.getElementById('weather-img');
    var heading = document.getElementById('heading');

    function updateHeading() {
        var now = new Date();
        var hours = now.getHours();
        var minutes = now.getMinutes();

        if (hours < 10) hours = '0' + hours;
        if (minutes < 10) minutes = '0' + minutes;

        heading.innerHTML = hours + ':' + minutes + ' ' + dayNames[now.getDay()];
    }

    schedule.addAndRun('*:*:00', function() {
        updateHeading();
    });

    function updateImage() {
        img.src = 'https://yr-svg.ffail.win/' + id + '?mode=dark&' + new Date().getTime();
    }

    schedule.addAndRun('*:59:00', function() {
        updateImage();
    });

    schedule.add('*:*:30', function() {
        if (!img.complete) {
            console.log(new Date().toISOString() + ' Yr image not loaded, trying again');
            updateImage();
        }
    });

    function formatHHMM(date) {
        var hours = date.getHours();
        var minutes = date.getMinutes();

        if (hours < 10) hours = '0' + hours;
        if (minutes < 10) minutes = '0' + minutes;

        return hours + ':' + minutes;
    }
})()
