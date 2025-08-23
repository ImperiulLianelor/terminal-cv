// src/utils/api.js

const BASE_URL = 'https://api.github.com';

// --- 1. Enhanced User Stats Fetcher ---
export const fetchUserStats = async (username) => {
    const response = await fetch(`${BASE_URL}/users/${username}`);
    if (!response.ok) {
        throw new Error(`User '${username}' not found.`);
    }
    return await response.json();
};

// --- 2. Repositories Fetcher ---
export const fetchUserRepos = async (username, sort = 'pushed', per_page = 5) => {
    // sort can be 'created', 'updated', 'pushed', 'full_name'
    // for stars, we need a different approach as the user repos endpoint doesn't sort by stars well.
    // A search query is better for sorting by stars. For simplicity, we'll stick to pushed/created.
    const response = await fetch(`${BASE_URL}/users/${username}/repos?sort=${sort}&per_page=${per_page}&direction=desc`);
    if (!response.ok) {
        throw new Error(`Could not fetch repos for '${username}'.`);
    }
    return await response.json();
};

// --- 3. Repository Languages Fetcher ---
export const fetchRepoLanguages = async (owner, repo) => {
    const response = await fetch(`${BASE_URL}/repos/${owner}/${repo}/languages`);
    if (!response.ok) {
        throw new Error(`Could not fetch languages for '${repo}'.`);
    }
    return await response.json();
};