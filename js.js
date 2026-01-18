    function checkEligibility() {
      let birthYear = document.getElementById("birthYear").value;
      let age = 2026 - birthYear;

      if (age >= 18) {
        document.getElementById("result").innerText = "Eligible";
      } else {
        document.getElementById("result").innerText = "Not Eligible";
      }
    }