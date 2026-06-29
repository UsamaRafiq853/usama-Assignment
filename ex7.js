class GithubUser extends HTMLElement {
  static get observedAttributes() {
    return ["username"];
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === "username" && oldValue !== newValue && newValue) {
      this.renderUser(newValue);
    }
  }

  async renderUser(username) {
    this.innerHTML = `<div style="font-family: Arial; padding: 15px;">Loading ${username}...</div>`;

    try {
      const response = await fetch(`https://api.github.com/users/${username}`);
      
      if (!response.ok) throw new Error("User not found");
      
      const user = await response.json();

      this.innerHTML = `
        <div style="
          border: 1px solid #ccc;
          padding: 15px;
          margin: 10px;
          width: 250px;
          border-radius: 10px;
          font-family: Arial, sans-serif;
        ">
          <img 
            src="${user.avatar_url}" 
            width="80"
            style="border-radius: 50%;"
            alt="${user.login}'s avatar"
          />
          <h3>${user.login}</h3>
          <p>Followers: ${user.followers}</p>
          <a href="${user.html_url}" target="_blank" rel="noopener">
            Visit Profile
          </a>
        </div>
      `;
    } catch (error) {
      this.innerHTML = `
        <div style="border: 1px solid red; padding: 15px; color: red; font-family: Arial;">
          Failed to load user "${username}"
        </div>
      `;
    }
  }
}

customElements.define("github-user", GithubUser);