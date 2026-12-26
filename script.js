document.addEventListener("DOMContentLoaded", function () {
  // ẨN/HIỆN THÔNG TIN CÁ NHÂN QUA EMAIL
  const emailForm = document.getElementById("email-form");
  const emailInput = document.getElementById("email-input");
  const emailHelper = document.getElementById("email-helper");
  const emailFormContainer = document.getElementById("email-form-container");
  const personalInfoContainer = document.getElementById(
    "personal-info-container",
  );

  const regex =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  if (emailForm) {
    emailForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const emailValue = emailInput.value.trim();

      if (emailValue === "") {
        emailHelper.textContent = "Vui lòng nhập địa chỉ email!";
        emailHelper.classList.remove("text-muted");
        emailHelper.classList.add("text-danger");
      } else if (!regex.test(emailValue)) {
        emailHelper.textContent = "Định dạng email không hợp lệ!";
        emailHelper.classList.remove("text-muted");
        emailHelper.classList.add("text-danger");
      } else {
        emailFormContainer.classList.add("hide");
        personalInfoContainer.classList.remove("hide");
      }
    });
  }

  // ẨN/HIỆN THÔNG TIN NGHỀ NGHIỆP
  const viewButtons = document.querySelectorAll(".btn-view");

  viewButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const parentCard = btn.closest(".job-card");
      const sectionContent = parentCard.querySelector(".section-content");

      if (sectionContent.classList.contains("hide")) {
        sectionContent.classList.remove("hide");
        btn.textContent = "▲ VIEW LESS";
      } else {
        sectionContent.classList.add("hide");
        btn.textContent = "▼ VIEW MORE";
      }
    });
  });
});
