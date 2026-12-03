import Swal from "sweetalert2";

function ConfirmDetails( formData , title = "Confirm Your details") {

  return Swal.fire({
    title: title,

    html: `
      <div style="text-align: left">
        ${Object.entries(formData).map(([key, value]) => `
          <p><b>${key}:</b> ${value}</p>
        `).join("")}
      </div>
    `,
    icon: "question",
    showCancelButton:true,
    confirmButtonText: "Confirm & Submit",
    cancelButtonText: "Cancel",
    confirmButtonColor: "#16a34a"
  });
}

export default ConfirmDetails