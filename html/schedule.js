(function (global) {
    'use strict';

    var second = 1000;
    var minute = second * 60;
    var hour = minute * 60;
    var day = hour * 24;

    var validTimeFormat = new RegExp(
        '^' +
        '(?:(?:0[0-9]|1[0-9]|2[0-3])|\\*)' +
        ':' +
        '(?:(?:[0-5][0-9])|\\*)' +
        ':' +
        '(?:(?:[0-5][0-9])|\\*)' +
        '$'
    );

    // plain object instead of Map
    var scheduledJobs = {};

    function parseTime(time) {
        var s = time.split(":");
        var result = [];
        for (var i = 0; i < s.length; i++) {
            if (isNaN(s[i])) {
                result.push(s[i]);
            } else {
                result.push(parseInt(s[i], 10));
            }
        }
        return result;
    }

    function add(time, job) {
        if (!validTimeFormat.test(time)) {
            throw new Error("time argument needs to be in HH:MM:SS (with optional * wildcards) format");
        }

        if (!scheduledJobs[time]) {
            scheduledJobs[time] = [];
        }

        scheduledJobs[time].push(job);
    }

    function addAndRun(time, job) {
        add(time, job);
        job(new Date());
    }

    function tick() {
        var now = new Date();
        var ms = now.getMilliseconds();

        setTimeout(tick, 1000 - ms);

        for (var time in scheduledJobs) {
            if (!scheduledJobs.hasOwnProperty(time)) continue;

            var jobs = scheduledJobs[time];
            var parsed = parseTime(time);

            var parsedHour = parsed[0];
            var parsedMinute = parsed[1];
            var parsedSecond = parsed[2];

            var hourNow = now.getHours();
            if (parsedHour !== '*' && parsedHour !== hourNow) continue;

            var minuteNow = now.getMinutes();
            if (parsedMinute !== '*' && parsedMinute !== minuteNow) continue;

            var secondNow = now.getSeconds();
            if (parsedSecond !== '*' && parsedSecond !== secondNow) continue;

            for (var i = 0; i < jobs.length; i++) {
                try {
                    jobs[i](now);
                } catch (e) {
                    // avoid alert in production-style code
                    if (global.console && console.error) {
                        console.error("Job scheduler error:", e);
                    }
                }
            }
        }
    }

    // start scheduler
    tick();

    // expose only one global
    global.schedule = {
        add: add,
        addAndRun: addAndRun
    };

})(typeof window !== 'undefined' ? window : this);
