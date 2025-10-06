function submitFeedback() {
    // Get the input values *inside* the function
    const username = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    const email = document.getElementById('email').value;
    const job = document.getElementById('job').value;
    const designation = document.getElementById('designation').value;
    const productType = document.getElementById('productType').value;
    const feedback = document.getElementById('feedbackText').value;
  
    // Display the entered information
    document.getElementById('userName').innerHTML = username;
    document.getElementById('userAge').innerHTML = age;
    document.getElementById('userEmail').innerHTML = email;
    document.getElementById('userJob').innerHTML = job;
    document.getElementById('userDesignation').innerHTML = designation;
    document.getElementById('userProductChoice').innerHTML = productType;
    document.getElementById('userFeedback').innerHTML = feedback;
  
    // Show the info section
    document.getElementById('userInfo').style.display = 'block';
  
    // Show confirmation
    alert('Thank you for your valuable feedback!');
  }
  
  // Attach the click event
  const submitButton = document.getElementById('submitBtn');
  submitButton.onclick = submitFeedback;
  
  // Allow Enter key to submit
  document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
      event.preventDefault(); // prevent form reload
      submitFeedback();
    }
  });
  