function generateCV() {
     
    saveData();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const address = document.getElementById("address").value;
    const summary = document.getElementById("summary").value;
    const education = document.getElementById("education").value;
    const experience = document.getElementById("experience").value;
    const skills = document.getElementById("skills").value;
    const references = document.getElementById("references").value;
   
    const summaryText = summary.replace(/\n/g, "<br>");
    const educationText = education.replace(/\n/g, "<br>");
    const experienceText = experience.replace(/\n/g, "<br>");
    const skillsText = skills.replace(/\n/g, "<br>");
    const referencesText = references.replace(/\n/g, "<br>");

    const imageFile = document.getElementById("image").files[0];

    if(imageFile){

        const reader = new FileReader();

        reader.onload = function(e){

            displayCV(e.target.result);

        }

        reader.readAsDataURL(imageFile);

    }else{

        displayCV("");

    }

    function displayCV(image){

        document.getElementById("cvOutput").innerHTML = `

        <div class="cv">

            <div class="header">

                ${image ? `<img src="${image}" class="profile">` : ""}

                <div>

                    <h1>${name}</h1>

                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Phone:</strong> ${phone}</p>
                    <p><strong>Address:</strong> ${address}</p>

                </div>

            </div>

               <h3>Professional Summary</h3>
               <p>${summaryText}</p>

               <h3>Education</h3>
               <p>${educationText}</p>

               <h3>Work Experience</h3>
               <p>${experienceText}</p>

                <h3>Skills</h3>
                <p>${skillsText}</p>

               <h3>References</h3>
                <p>${referencesText}</p>

        </div>

        `;
    }
}
function printCV() {

    let printContents = document.getElementById("cvOutput").innerHTML;

    let originalContents = document.body.innerHTML;

    document.body.innerHTML = printContents;

    window.print();

    document.body.innerHTML = originalContents;

    location.reload();
}
function downloadPDF(){

    const element = document.getElementById("cvOutput");

    const options = {
        margin: 0.5,
        filename: "My_CV.pdf",
        image: { type: "jpeg", quality: 1 },
        html2canvas: { scale: 2 },
        jsPDF: {
            unit: "in",
            format: "letter",
            orientation: "portrait"
        }
    };

    html2pdf().set(options).from(element).save();

}
function saveData() {

    localStorage.setItem("name", document.getElementById("name").value);
    localStorage.setItem("email", document.getElementById("email").value);
    localStorage.setItem("phone", document.getElementById("phone").value);
    localStorage.setItem("address", document.getElementById("address").value);
    localStorage.setItem("summary", document.getElementById("summary").value);
    localStorage.setItem("education", document.getElementById("education").value);
    localStorage.setItem("experience", document.getElementById("experience").value);
    localStorage.setItem("skills", document.getElementById("skills").value);
    localStorage.setItem("references", document.getElementById("references").value);

}
function clearData(){

    localStorage.clear();

    location.reload();

}
window.onload = function () {

    document.getElementById("name").value = localStorage.getItem("name") || "";
    document.getElementById("email").value = localStorage.getItem("email") || "";
    document.getElementById("phone").value = localStorage.getItem("phone") || "";
    document.getElementById("address").value = localStorage.getItem("address") || "";
    document.getElementById("summary").value = localStorage.getItem("summary") || "";
    document.getElementById("education").value = localStorage.getItem("education") || "";
    document.getElementById("experience").value = localStorage.getItem("experience") || "";
    document.getElementById("skills").value = localStorage.getItem("skills") || "";
    document.getElementById("references").value = localStorage.getItem("references") || "";

};