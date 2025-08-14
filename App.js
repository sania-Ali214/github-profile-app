import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUser } from './actions/userActions';
import { useGetUserReposQuery } from './services/githubApi';

function App() {
  const [username, setUsername] = useState('');
  const dispatch = useDispatch();
  const { user, loading, error } = useSelector((state) => state.user);

  const handleSearch = () => {
    if (username) {
      dispatch(fetchUser(username));
    }
  };

  // Fetch repos only if user is loaded (skip otherwise)
  const {
    data: repos,
    isLoading: reposLoading,
    error: reposError,
  } = useGetUserReposQuery(username, { skip: !user });

  return (
    <div style={{ padding: '20px' }}>
      <h1>GitHub User Profile App</h1>
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter GitHub username"
        style={{ marginRight: '10px' }}
      />
      <button onClick={handleSearch}>Search</button>

      {loading && <p>Loading user profile...</p>}
      {error && <p>Error: {error}</p>}
      {user && (
        <div>
          <img src={user.avatar_url} alt="Avatar" width="100" />
          <h2>{user.name || user.login}</h2>
          <p>Bio: {user.bio || 'N/A'}</p>
          <p>Followers: {user.followers}</p>
          <p>Following: {user.following}</p>
          <p>Public Repos: {user.public_repos}</p>
        </div>
      )}

      {user && (
        <div>
          <h3>Repositories</h3>
          {reposLoading && <p>Loading repositories...</p>}
          {reposError && <p>Error loading repos: {reposError?.message}</p>}
          {repos && (
            <ul>
              {repos.map((repo) => (
                <li key={repo.id}>
                  <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                    {repo.name}
                  </a>{' '}
                  - ⭐ {repo.stargazers_count}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
