import React, { useState, useRef, useEffect, useContext } from 'react';
import styled, { useTheme } from 'styled-components';
import Draggable from 'react-draggable';
import Welcome from './Welcome';
import Input from './Input';
import Output from './Output';
import { processCommand, commandList, USER_NAME } from '../utils/commandProcessor';
import { ThemeContext } from '../context/ThemeContext';
import { fetchUserStats, fetchUserRepos, fetchRepoLanguages } from '../utils/api';

const TerminalWindow = styled.div`
  width: 100%;
  max-width: 900px;
  height: 600px;
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.comment};
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const Header = styled.div`
  background: ${({ theme }) => theme.colors.comment};
  padding: 8px;
  display: flex;
  align-items: center;
  cursor: grab;

  &:active {
    cursor: grabbing;
  }
`;

const Dot = styled.span`import the functions we want t
  background-color: ${props => props.color};
`;

const Content = styled.div`
  flex-grow: 1;
  overflow-y: auto;
  padding: 20px;
  &::-webkit-scrollbar {
    width: 8px;
  }
  &::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors.comment};
    border-radius: 4px;
  }
`;

const fetchGitHubStats = async (username) => {
    try {
        username = "ImperiulLianelor"
        const response = await fetch(`https://api.github.com/users/${username}`);
        if (!response.ok) {
            throw new Error(`User '${username}' not found.`);
        }
        const data = await response.json();
        let stats = `\n<span style="color: #9ece6a">GitHub Stats for ${data.login}</span>\n`;
        stats += `  <span style="color: #7aa2f7">Public Repos:</span> ${data.public_repos}\n`;
        stats += `  <span style="color: #7aa2f7">Followers:</span>    ${data.followers}\n`;
        stats += `  <span style="color: #7aa2f7">Following:</span>    ${data.following}\n`;
        stats += `  <span style="color: #7aa2f7">Profile:</span>      <a href="${data.html_url}" target="_blank">${data.html_url}</a>\n`;
        return stats;
    } catch (error) {
        return `Error: ${error.message}`;
    }
};

const Terminal = () => {
    const [history, setHistory] = useState([{ type: 'response', content: <Welcome /> }]);
    const [inputValue, setInputValue] = useState('');
    const [commandHistory, setCommandHistory] = useState([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const [isLoading, setIsLoading] = useState(false);

    const nodeRef = useRef(null);
    const contentRef = useRef(null);
    const inputRef = useRef(null);
    const { setThemeName } = useContext(ThemeContext);
    const theme = useTheme();

    useEffect(() => {
        if (contentRef.current) {
            contentRef.current.scrollTop = contentRef.current.scrollHeight;
        }
    }, [history]);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    const handleCommand = async () => {
        if (isLoading) return;
    
        const command = inputValue.trim();
        if (!command) return;
    
        const newHistory = [...history, { type: 'command', content: command }];
        const result = processCommand(command);
    
        if (result.type === 'api') {
            setIsLoading(true);
            let responseContent = ''; // This will hold the final formatted string
            try {
                // Use a switch to handle different API commands
                switch (result.command) {
                    case 'github':
                        const stats = await fetchUserStats('ImperiulLianelor');
                        responseContent = `\n<span style="color: #9ece6a">${stats.name}</span> (<a href="${stats.html_url}" target="_blank">${stats.login}</a>)\n`;
                        responseContent += `${stats.bio}\n\n`;
                        responseContent += `<span style="color: #7aa2f7">Repos:</span> ${stats.public_repos}   <span style="color: #7aa2f7">Followers:</span> ${stats.followers}   <span style="color: #7aa2f7">Following:</span> ${stats.following}\n`;
                        break;
    
                    case 'repos':
                        const repos = await fetchUserRepos('ImperiulLianelor');
                        responseContent = '5 most recently updated repositories:\n\n';
                        repos.forEach(repo => {
                            responseContent += `<span style="color: #9ece6a">${repo.name}</span> - <span style="color: #7aa2f7">★ ${repo.stargazers_count}</span>\n`;
                            responseContent += `  └─ ${repo.description || 'No description'}\n`;
                        });
                        break;
                        
                    case 'project-details':
                        const project = result.payload;
                        const urlParts = project.url.split('/');
                        const owner = urlParts[urlParts.length - 2];
                        const repoName = urlParts[urlParts.length - 1];
    
                        const languages = await fetchRepoLanguages(owner, repoName);
                        const totalBytes = Object.values(languages).reduce((a, b) => a + b, 0);
                        
                        let details = `\n<span style="color: #9ece6a">${repoName}</span>\n`;
                        details += `  <span style="color: #7aa2f7">Description:</span> ${project.description}\n`;
                        details += `  <span style="color: #7aa2f7">Stack:</span>       ${project.stack}\n`;
                        
                        details += `  <span style="color: #7aa2f7">Languages:</span>   `;
                        if (totalBytes > 0) {
                            Object.keys(languages).forEach(lang => {
                                const percentage = ((languages[lang] / totalBytes) * 100).toFixed(1);
                                details += `${lang} (${percentage}%), `;
                            });
                            details = details.slice(0, -2); // Remove trailing comma and space
                        } else {
                            details += "Not available.";
                        }
                        
                        details += `\n  <span style="color: #7aa2f7">Repo:</span>        <a href="${project.url}" target="_blank">${project.url}</a>\n`;
                        if (project.live) {
                            details += `  <span style="color: #7aa2f7">Live Demo:</span>   <a href="${project.live}" target="_blank">${project.live}</a>\n`;
                        }
                        responseContent = details;
                        break;
                    
                    default:
                        responseContent = `Error: API command '${result.command}' not recognized.`;
                }
                setHistory([...newHistory, { type: 'response', content: responseContent }]);
            } catch (error) {
                // If any API call fails, show the error message in the terminal
                setHistory([...newHistory, { type: 'response', content: error.message }]);
            }
            setIsLoading(false); // Always turn off loading, even if there's an error
    
        } else if (result.type === 'theme') {
            setThemeName(result.themeName);
            setHistory([...newHistory, { type: 'response', content: result.content }]);
        } else if (result.type === 'clear') {
            setHistory([]);
        } else if (result.type === 'open') {
            window.open(result.url, '_blank');
            setHistory([...newHistory, { type: 'response', content: result.content }]);
        } else {
            // This handles standard responses (like 'about', 'skills', etc.)
            setHistory([...newHistory, result]);
        }
    
        setCommandHistory(prev => [command, ...prev]);
        setHistoryIndex(-1);
        setInputValue('');
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleCommand();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (historyIndex < commandHistory.length - 1) {
                const newIndex = historyIndex + 1;
                setHistoryIndex(newIndex);
                setInputValue(commandHistory[newIndex]);
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex > 0) {
                const newIndex = historyIndex - 1;
                setHistoryIndex(newIndex);
                setInputValue(commandHistory[newIndex]);
            } else {
                setHistoryIndex(-1);
                setInputValue('');
            }
        } else if (e.key === 'Tab') {
            e.preventDefault();
            const matchingCommands = commandList.filter(cmd => cmd.startsWith(inputValue));
            if (matchingCommands.length === 1) {
                setInputValue(matchingCommands[0]);
            }
        }
    };


    return (
        <Draggable
            handle=".drag-handle"
            bounds="parent"
            nodeRef={nodeRef}
        >
            <TerminalWindow ref={nodeRef}>
                <Header className="drag-handle">
                    <Dot color={theme.colors.red} />
                    <Dot color={theme.colors.yellow} />
                    <Dot color={theme.colors.green} />
                </Header>
                <Content ref={contentRef} onClick={() => inputRef.current?.focus()}>
                    <Output history={history} username={USER_NAME} />
                    <Input
                        ref={inputRef}
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        isLoading={isLoading}
                        username={USER_NAME}
                    />
                </Content>
            </TerminalWindow>
        </Draggable>
    );
};

export default Terminal;