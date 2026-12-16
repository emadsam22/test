document.addEventListener("DOMContentLoaded", () => {
  const testButton = document.getElementById("testButton");
  const statusMessage = document.getElementById("statusMessage");

  if (testButton && statusMessage) {
    testButton.addEventListener("click", () => {
      statusMessage.textContent = "Success! JavaScript is working correctly.";
      statusMessage.classList.add("success");
      testButton.textContent = "Test passed ✓";
    });
  }
});
