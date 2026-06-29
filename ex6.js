async function showEx6Solution() {
  const ex6Input = document.getElementById("ex6-input").value;
  const outputElement = document.getElementById("ex6-output");

  outputElement.innerText = "Loading...";

  try {
    const topRepo = await getTopForkedRepo(ex6Input);
    
    if (typeof topRepo === "string") {
      outputElement.innerText = topRepo;
    } else {
      outputElement.innerText = `Top Forked Repo: ${topRepo.name} (${topRepo.forks} forks)`;
    }
  } catch (error) {
    outputElement.innerText = "Error fetching user data.";
    console.error(error);
  }
}

async function getTopForkedRepo(username) {
  const response = await fetch(`https://api.github.com/users/${username}/repos`);

  if (!response.ok) {
    return "User not found or API limit reached";
  }

  const repos = await response.json();

  if (!Array.isArray(repos) || repos.length === 0) {
    return "No repositories found";
  }

  const topRepo = repos.reduce((max, repo) => 
    repo.forks_count > max.forks_count ? repo : max
  , repos[0]);

  return {
    name: topRepo.name,
    forks: topRepo.forks_count
  };
}