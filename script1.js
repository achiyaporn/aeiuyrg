function loadReports(){

    let reports =
    JSON.parse(localStorage.getItem("reports")) || [];

    let html = "";

    reports.forEach((item,index)=>{

        html += `
        <tr>
            <td>${item.date}</td>
            <td>${item.fullname}</td>
            <td>${item.province}</td>
            <td>${item.district}</td>
            <td>${item.type}</td>
            <td>${item.detail}</td>
            <td>${item.status}</td>
        </tr>
        `;

    });

    document.getElementById("reportTable")
    .innerHTML = html;

}

loadReports();