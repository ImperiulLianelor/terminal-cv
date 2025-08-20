import React from 'react';
import styled from 'styled-components';
import { TypeAnimation } from 'react-type-animation';

const AsciiArt = styled.pre`
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 20px;
`;

const WelcomeText = () => (
    <div>
        <AsciiArt>
{`
 __  __   __   __  __  __  __
|  \\/  | /  \\ |  \\|  ||  \\/  |
| |\\/| |/ /\\ \\| |\\| || |\\/| |
| |  | / ____ \\ |  | || |  | |
|_|  |_/_/    \\_\\_|  |_||_|  |_|
`}
        </AsciiArt>
        <TypeAnimation
            sequence={[
                'Welcome to my Interactive CV!',
                2000,
                "Type 'help' to see a list of available commands.",
                2000,
            ]}
            wrapper="div"
            cursor={true}
            repeat={Infinity}
        />
    </div>
);

export default WelcomeText;