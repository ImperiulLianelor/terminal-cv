// src/components/Welcome.js

import React, { useState, useEffect } from 'react';
import styled from 'styled-components';


const animationFrames = [
   `
    ████████╗███████╗██████╗ ███╗   ███╗██╗███╗   ██╗ █████╗ ██╗       ██████╗██╗   ██╗
    ╚══██╔══╝██╔════╝██╔══██╗████╗ ████║██║████╗  ██║██╔══██╗██║      ██╔════╝██║   ██║
       ██║   █████╗  ██████╔╝██╔████╔██║██║██╔██╗ ██║███████║██║█████╗██║     ██║   ██║
       ██║   ██╔══╝  ██╔══██╗██║╚██╔╝██║██║██║╚██╗██║██╔══██║██║╚════╝██║     ╚██╗ ██╔╝
       ██║   ███████╗██║  ██║██║ ╚═╝ ██║██║██║ ╚████║██║  ██║███████╗ ╚██████╗ ╚████╔╝ 
       ╚═╝   ╚══════╝╚═╝  ╚═╝╚═╝     ╚═╝╚═╝╚═╝  ╚═══╝╚═╝  ╚═╝╚══════╝  ╚═════╝  ╚═══╝ 
   `
]
const AsciiArt = styled.pre`
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 20px;
  /* Left-aligning works better for a horizontal scroll */
  text-align: center; 
  /* Prevent the text from wrapping to a new line */
  white-space: pre; 
  overflow: hidden; /* Hide any characters that might overflow */
  font-family: monospace;
  font-weight: bold;
`;

const WelcomeText = styled.div`
  /* Aligning this left to match the animation */
  text-align: left;
`;

const Welcome = () => {
    const [frameIndex, setFrameIndex] = useState(0);

    useEffect(() => {
        // A faster speed feels more like a data stream
        const animationSpeed = 120;

        const interval = setInterval(() => {
            setFrameIndex(prevIndex => (prevIndex + 1) % animationFrames.length);
        }, animationSpeed);

        return () => clearInterval(interval);
    }, []);

    return (
        <div>
            <AsciiArt>
                {animationFrames[frameIndex]}
            </AsciiArt>
            <WelcomeText>
                Welcome to my Interactive CV!
                <div>Type `help` to see a list of available commands.</div>
            </WelcomeText>
        </div>
    );
};

export default Welcome;