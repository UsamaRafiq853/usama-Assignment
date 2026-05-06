// Function to check baggage weight
function checkBaggage() {

  let baggageWeight = parseInt(document.getElementById("weight").value);

  alert("Current baggage weight: " + baggageWeight + "kg");

  // Check if baggage exceeds limit
  if (baggageWeight > 15) {

    alert(
      "Your baggage is overweight by " +
      (baggageWeight - 15) +
      "kg. Please remove some items."
    );

    // Show remove section
    document.getElementById("removed").style.display = "block";
    document.getElementById("removeBtn").style.display = "block";

  } else {

    alert("Baggage accepted. You may proceed to check-in.");

  }
}

// Function to remove extra weight
function reduceWeight() {

  let currentWeight = parseInt(document.getElementById("weight").value);

  let removedWeight = parseInt(document.getElementById("removed").value);

  alert("Removing " + removedWeight + "kg from baggage");

  // Calculate updated weight
  let updatedWeight = currentWeight - removedWeight;

  // Update weight field
  document.getElementById("weight").value = updatedWeight;

  // Final status check
  if (updatedWeight > 15) {

    alert(
      "Updated baggage weight is " +
      updatedWeight +
      "kg. Still overweight, please remove more items."
    );

  } else {

    alert(
      "Updated baggage weight is " +
      updatedWeight +
      "kg. Baggage is now within the allowed limit."
    );

    // Hide remove controls
    document.getElementById("removed").style.display = "none";
    document.getElementById("removeBtn").style.display = "none";
  }
}