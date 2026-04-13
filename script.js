// script.js

// Simulate job listings (usually this data comes from a backend)
const jobListings = [
  {
    title: "Web Developer",
    company: "TechCorp",
    description: "Looking for a passionate web developer to join our team.",
    id: 1
  },
  {
    title: "UI/UX Designer",
    company: "DesignCo",
    description: "Seeking a creative UI/UX designer to improve user experience.",
    id: 2
  },
  {
    title: "Project Manager",
    company: "BizWorks",
    description: "We need a project manager to lead exciting new initiatives.",
    id: 3
  }
];

// Function to generate job listings dynamically
function displayJobListings() {
  const jobListingsContainer = document.getElementById('jobListings');

  // Clear any previous job listings
  jobListingsContainer.innerHTML = '';

  // Loop through job listings and create cards
  jobListings.forEach(job => {
    const jobCard = document.createElement('div');
    jobCard.classList.add('job-card');

    jobCard.innerHTML = `
      <h3>${job.title}</h3>
      <p class="company"><strong>Company:</strong> ${job.company}</p>
      <p>${job.description}</p>
      <button onclick="applyForJob(${job.id})">Apply</button>
    `;

    jobListingsContainer.appendChild(jobCard);
  });
}

// Function to simulate applying for a job
function applyForJob(jobId) {
  const job = jobListings.find(job => job.id === jobId);
  if (job) {
    alert(`You have successfully applied for the job: ${job.title} at ${job.company}!`);
  }
}

// Call the function to display job listings when the page loads
displayJobListings();
