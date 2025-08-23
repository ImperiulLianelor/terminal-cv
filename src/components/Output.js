// src/components/Output.js

import React from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const OutputLine = styled(motion.div)`
  margin-bottom: 5px;
  white-space: pre-wrap;
  word-wrap: break-word;
`;

const CommandOutput = styled.div`
  display: flex;
`;

const Prompt = styled.span`
  color: ${({ theme }) => theme.colors.green};
  margin-right: 10px;
`;

const Output = ({ history, username }) => {
    const renderContent = (content) => {
        // === THIS IS THE NEW LOGIC ===
        // If the content is a string, use dangerouslySetInnerHTML
        if (typeof content === 'string') {
            return <div dangerouslySetInnerHTML={{ __html: content }} />;
        }
        // Otherwise, render it directly as a React component
        return content;
    };

    return (
        <div>
            <AnimatePresence>
                {history.map((item, index) => (
                    <OutputLine
                        key={index}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        {item.type === 'command' ? (
                            <CommandOutput>
                                <Prompt>{username}@portfolio:~$</Prompt>
                                <span>{item.content}</span>
                            </CommandOutput>
                        ) : (
                            // Use our new smart rendering function
                            renderContent(item.content)
                        )}
                    </OutputLine>
                ))}
            </AnimatePresence>
        </div>
    );
};

export default Output;