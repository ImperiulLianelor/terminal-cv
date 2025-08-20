// src/components/Terminal.js

import React, { useState, useRef, useEffect, useContext } from 'react';
import styled, { useTheme } from 'styled-components'; // Import useTheme
import Welcome from './Welcome';
import Input from './Input';
import Output from './Output';
import { processCommand, commandList } from '../utils/commandProcessor';
import { ThemeContext } from '../context/ThemeContext';

const TerminalWindow = styled.div`
  width: 100%;
  max-width: 900px;
  height: 600px;
  
  /* === FIX 1: Use theme for background and border === */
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
`;

const Dot = styled.span`
  height: 12px;
  width: 12px;
  border-radius: 50%;
  display: inline-block;
  margin-left: 6px;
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

const Terminal = () => {
    const [history, setHistory] = useState([{ type: 'response', content: <Welcome /> }]);
    const [inputValue, setInputValue] = useState('');
    const [commandHistory, setCommandHistory] = useState([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const contentRef = useRef(null);
    const inputRef = useRef(null);
    const { setThemeName } = useContext(ThemeContext);
    
    // === FIX 2: Get the full theme object to use in our component ===
    const theme = useTheme();

    useEffect(() => {
        if (contentRef.current) {
            contentRef.current.scrollTop = contentRef.current.scrollHeight;
        }
    }, [history]);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    const handleCommand = () => {
        const command = inputValue.trim();
        if (!command) return;

        const newHistory = [...history, { type: 'command', content: command }];
        const result = processCommand(command);
        
        if (result.type === 'theme') {
            setThemeName(result.themeName);
            setHistory([...newHistory, { type: 'response', content: result.content }]);
        } else if (result.type === 'clear') {
            setHistory([]);
        } else {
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
        <TerminalWindow onClick={() => inputRef.current?.focus()}>
            <Header>
                {/* === FIX 3: Use theme colors for the header dots === */}
                <Dot color={theme.colors.red} />
                <Dot color={theme.colors.yellow} />
                <Dot color={theme.colors.green} />
            </Header>
            <Content ref={contentRef}>
                <Output history={history} />
                <Input
                    ref={inputRef}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
            </Content>
        </TerminalWindow>
    );
};

export default Terminal;