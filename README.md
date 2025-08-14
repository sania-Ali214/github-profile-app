GitHub User Profile App Implementation

This app is a React application that fetches and displays a GitHub user's profile and repositories using two approaches for async state management:

Redux Thunk → Manual async action handling for fetching the user profile.

RTK Query → Automatic fetching, caching, and state management for repositories.

Setup Instructions

Create a new React app:

npx create-react-app github-profile-app
cd github-profile-app


Install dependencies:

npm install @reduxjs/toolkit react-redux redux-thunk


(Note: redux-thunk comes with @reduxjs/toolkit but is explicitly used here.)

Replace the contents of the relevant files in src/ as shown below.

Run the app:

npm start


Open: http://localhost:3000
Enter a GitHub username (e.g., octocat) → Click Search → View profile & repos.

Key Concepts

Redux Thunk → For manual async control: dispatch request → success/failure.

RTK Query → For declarative fetching, caching, and automatic loading/error state handling.

No Authentication Needed → Uses public GitHub API (limit: 60 requests/hour without token).

Code Structure
src/index.js           → App entry point + Redux Provider
src/store.js           → Store setup with Thunk & RTK Query
src/actions/userActions.js → Redux Thunk for fetching user profile
src/reducers/userReducer.js → Reducer for user state
src/services/githubApi.js   → RTK Query API slice for repos
src/App.js             → Main UI + event handling

Redux Thunk Example (Manual Async Action)
export const fetchUser = (username) => {
  return async (dispatch) => {
    dispatch(fetchUserRequest());
    try {
      const response = await fetch(`https://api.github.com/users/${username}`);
      if (!response.ok) throw new Error('User not found');
      const data = await response.json();
      dispatch(fetchUserSuccess(data));
    } catch (error) {
      dispatch(fetchUserFailure(error.message));
    }
  };
};


Usage:

dispatch(fetchUser(username));

RTK Query Example (Automatic Fetching + Caching)
export const githubApi = createApi({
  reducerPath: 'githubApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://api.github.com/' }),
  endpoints: (builder) => ({
    getUserRepos: builder.query({
      query: (username) => `users/${username}/repos`,
    }),
  }),
});

export const { useGetUserReposQuery } = githubApi;


Usage:

const { data, isLoading, error } = useGetUserReposQuery(username);

Features

Searches any public GitHub profile by username.

Displays:

Avatar, Name, Bio

Followers / Following / Public Repo Count

Lists repositories with:

Name (linked to GitHub repo)

Star count ⭐

Handles:

Loading states

Error states

Caching of repositories