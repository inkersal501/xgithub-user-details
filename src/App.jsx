import { useState } from "react";
import "./App.css";

export default function App() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const fetchUser = async () => {
    if (!username.trim()) {
      setError("Please enter a GitHub username.");
      setUser(null);
      return;
    }

    setError("");

    try {
      const res = await fetch(
        `https://api.github.com/users/${username}`
      );

      if (!res.ok) throw new Error("User not found");

      const data = await res.json();
      setUser(data);
    } catch {
      setError("User not found.");
      setUser(null);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      fetchUser();
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h1>GitHub User Finder</h1>
        <p className="subtitle">
          Search a GitHub username to see profile details.
        </p>

        <div className="search-row">
          <input
            name="username"
            placeholder="e.g. torvalds, gaearon, octocat"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button onClick={fetchUser}>Search</button>
        </div>

        {error && <div className="error">{error}</div>}

        {!user && !error && (
          <p className="empty">
            No user yet. Try searching for “octocat”.
          </p>
        )}

        {user && (
          <div className="profile">
            <img src={user.avatar_url} alt={user.login} />

            <div className="details">
              <h2>
                {user.name} <span>@{user.login}</span>
              </h2>

              <div className="stats">
                <span><b>{user.public_repos}</b> Repos</span>
                <span><b>{user.followers}</b> Followers</span>
                <span><b>{user.following}</b> Following</span>
              </div>

              <div className="meta">
                {user.location && <span>📍 {user.location}</span>}
                {user.company && <span>🏢 {user.company}</span>}
                {user.blog && (
                  <a href={user.blog} target="_blank">🔗 {user.blog}</a>
                )}
                <a href={user.html_url} target="_blank">
                  👤 View on GitHub
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
