// src/utils/commandProcessor.js

import { themeNames } from '../styles/theme'; // Corrected import path

const commands = {
    help: `
Available commands:
  <span style="color: #7aa2f7">theme</span>      - Change the terminal theme
  <span style="color: #7aa2f7">about</span>      - Who I am
  <span style="color: #7aa2f7">skills</span>     - My technical skills
  <span style="color: #7aa2f7">projects</span>   - My recent work
  <span style="color: #7aa2f7">contact</span>    - How to reach me
  <span style="color: #7aa2f7">clear</span>      - Clear the terminal screen
    `,
    about: `
Hello! I'm [Your Name], a passionate and creative software developer based in [Your City]. 
I specialize in front-end development with a strong focus on building intuitive and dynamic user interfaces. 
My journey into tech started with a fascination for how things work, and it has evolved into a career where I get to build them.
    `,
    skills: `
<span style="color: #9ece6a">Languages:</span>  JavaScript (ES6+), HTML5, CSS3, Python
<span style="color: #9ece6a">Frameworks:</span> React.js, Node.js, Express.js
<span style="color: #9ece6a">Databases:</span>  MongoDB, PostgreSQL
<span style="color: #9ece6a">Tools:</span>      Git, Webpack, Docker, Figma
    `,
    projects: `
Here are a few of my projects:

* <a href="https://github.com/your-username/project-one" target="_blank">Project One</a> - A web application that does amazing things. Built with React and Node.js.
* <a href="https://github.com/your-username/project-two" target="_blank">Project Two</a> - A data visualization tool using D3.js to display complex datasets.
* <a href="https://github.com/your-username/project-three" target="_blank">This Terminal CV</a> - The project you're looking at right now!
    `,
    contact: `
You can reach me through the following channels:

<span style="color: #9ece6a">Email:</span>     <a href="mailto:youremail@example.com">youremail@example.com</a>
<span style="color: #9ece6a">LinkedIn:</span>  <a href="https://linkedin.com/in/your-profile" target="_blank">linkedin.com/in/your-profile</a>
<span style="color: #9ece6a">GitHub:</span>    <a href="https://github.com/your-username" target="_blank">github.com/your-username</a>
    `
};


export const processCommand = (command) => {
    const args = command.toLowerCase().split(' ');
    const cmd = args[0];

    if (cmd === 'clear') {
        return { type: 'clear' };
    }

    if (cmd === 'theme') {
        const requestedTheme = args[1]; // This will be lowercase, e.g., 'solarizedlight'
        if (!requestedTheme) {
            return {
                type: 'response',
                content: `Usage: theme [theme_name]\nAvailable themes: ${themeNames.join(', ')}`,
            };
        }

        // Find the theme name from our list that matches the user's input, ignoring case.
        const matchingTheme = themeNames.find(
            (name) => name.toLowerCase() === requestedTheme
        );

        if (matchingTheme) {
            // If a match is found, use the correctly-cased name from our list.
            return {
                type: 'theme',
                themeName: matchingTheme, 
                content: `Theme changed to ${matchingTheme}`,
            };
        }
        
        
        return {
            type: 'response',
            content: `Theme '${requestedTheme}' not found. Available themes: ${themeNames.join(', ')}`,
        };
    }

    const response = commands[cmd];
    if (response) {
        return { type: 'response', content: response };
    }
    
    return { type: 'response', content: `command not found: ${cmd}. Type 'help' for a list of commands.` };
};

export const commandList = [...Object.keys(commands), 'theme'];