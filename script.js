localStorage.setItem(
    "events",
    JSON.stringify(events)
);
function sendReport(){

    let reports =
    JSON.parse(localStorage.getItem("reports")) || [];

    const report = {

        fullname:
        document.getElementById("fullname").value,

        province:
        document.getElementById("province").value,

        district:
        document.getElementById("district").value,

        type:
        document.getElementById("eventType").value,

        detail:
        document.getElementById("detail").value,

        status:"รอตรวจสอบ",

        date:new Date().toLocaleString("th-TH")

    };

    reports.push(report);

    localStorage.setItem(
        "reports",
        JSON.stringify(reports)
    );

    alert("ส่งข้อมูลเรียบร้อย");

}