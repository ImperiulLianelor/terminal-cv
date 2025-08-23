import { themeNames } from '../styles/theme';

export const USER_NAME = 'Sebastian';
export const GITHUB_USERNAME = 'ImperiulLianelor';


const projectData = {
    'terminal-cv': {
        description: 'An interactive, terminal-style CV built with React.',
        stack: 'React, styled-components, Framer Motion',
        url: 'https://github.com/ImperiulLianelor/terminal-cv',
        live: 'https://ImperiulLianelor.github.io/terminal-cv'
    },
    'face-attendance-system': {
        description: 'A system implementing face recognition for attendance purposes.',
        stack: 'Python, Machine Learning Libraries',
        url: 'https://github.com/ImperiulLianelor/face-attendance-system',
    },
    'to-do-list': {
        description: 'A university project demonstrating fundamental Java concepts.',
        stack: 'Java, SQL',
        url: `https://github.com/ImperiulLianelor/to-do-list-in-java`, 
    },
     'udp-socket-client': {
        description: 'A client application demonstrating networking knowledge.',
        stack: 'Python (Networking)',
        url: `https://github.com/ImperiulLianelor/simple-udp-socket-server-client-`, 
    },
    'decryption-using-cryptanalysis': {
        description: 
        `Decryption application using Caesar Cipher with an unknown shift key 
               that can determine its original file type`,
        stack: 'Python',
        url: 'https://github.com/ImperiulLianelor/decryption-using-cryptanalisys'
    },
    'webcrawler': {
        description: 
        `Webcrawler built in C and C++`,
        stack: 'C, C++',
        url: 'https://github.com/ImperiulLianelor/webcrawler'
    },
    'inventory-manager': {
        description: 
        `A simple inventory-manager to organise items`,
        stack: 'C++',
        url: 'https://github.com/ImperiulLianelor/inventory-manager-'
    },
    'cipher-app': {
        description: 
        'A command-line application that implements classic ciphering algorithms for encryption and decryption of text files.',        
        stack: 'Python',
        url: 'https://github.com/ImperiulLianelor/cipher-app'

    },
    'auction-app': {
        description: 
        'Auction app that allows bidding for different items',
        stack: 'React, Javascript ',
        url: 'https://github.com/ImperiulLianelor/auctionapp'
    }
};


const commands = {
    help: `
Available commands:
  <span style="color: #7aa2f7">about</span>      - A brief summary about me
  <span style="color: #7aa2f7">work</span>       - My work experience
  <span style="color: #7aa2f7">education</span>  - My education and training
  <span style="color: #7aa2f7">skills</span>     - My technical skills
  <span style="color: #7aa2f7">projects</span>   - My recent work
  <span style="color: #7aa2f7">github</span>     - My GitHub profile overview
  <span style="color: #7aa2f7">repos</span>      - My 5 most recently updated repositories
  <span style="color: #7aa2f7">theme</span>      - Change the terminal theme
  <span style="color: #7aa2f7">clear</span>      - Clear the terminal screen
    `,
    about: 
    `I am a curious, passionate and hardworking person. Being a fresh graduate, I am looking forward to developing my soft, critical, and technical skills, to accumulate experience and to bring added value to the organization I am involved in.`,
    
    
    work: `
<div>
  <span style="display: inline-block; width: 120px; color: #9ece6a;">Dec 2024 - Jan 2025</span> BRICKBYBRICK, Timisoara – Barista
</div>
<div>
  <span style="display: inline-block; width: 120px; color: #9ece6a;">Oct 2024 - Dec 2024</span> REM'S COFFEE, Timisoara – Barista
</div>
<div>
  <span style="display: inline-block; width: 120px; color: #9ece6a;">Jun 2024 - Oct 2024</span> TED'S COFFEE, Timisoara – Barista
</div>

Learned to handle difficult client situations, stress, and high-traffic hours through effective communication and teamwork.
    `,

   
    education: `
<span style="color: #9ece6a">University Degree - Computer Science (in English)</span>
<span style="color: #7aa2f7">Univeristatea de Vest, Timisoara</span> (Oct 2022 - Jul 2025)

<span style="color: #9ece6a">Bacalaureat - Computer Science</span>
<span style="color: #7aa2f7">Colegiu National "Diaconovici-Tietz", Resita</span> (Sep 2018 - Jul 2022)

<span style="color: #9ece6a">Achievements</span>
<span style="color: #7aa2f7">Place 68</span>    - National Olympiad in Informatics (2019)
<span style="color: #7aa2f7">First Place</span> - County Phase, Olympiad in Informatics (2019)
    `,

    
    skills: `
<div><span style="display: inline-block; width: 140px; color: #9ece6a;">Languages:</span>JavaScript, Python, C, C++, HTML, CSS, Java, Bash/Shell</div>
<div><span style="display: inline-block; width: 140px; color: #9ece6a;">Web/Frameworks:</span>React.js, Node.js, ExpressJs</div>
<div><span style="display: inline-block; width: 140px; color: #9ece6a;">DevOps & Tools:</span>Git, Docker, Jenkins, Linux</div>
<div><span style="display: inline-block; width: 140px; color: #9ece6a;">Software:</span>MS Office Suite (Word, Excel, PowerPoint) - Advanced</div>
    `,
    contact: `
<div><span style="display: inline-block; width: 110px; color: #9ece6a;">Email:</span>     <a href="mailto:sebastian.popa03@e-uvt.ro">sebastian.popa03@e-uvt.ro</a></div>
<div><span style="display: inline-block; width: 110px; color: #9ece6a;">LinkedIn:</span>  <a href="https://www.linkedin.com/in/sebastian-popa-ba40bb2b1/" target="_blank">linkedin.com/in/sebastian-popa</a></div>
<div><span style="display: inline-block; width: 110px; color: #9ece6a;">GitHub:</span>    <a href="https://github.com/ImperiulLianelor" target="_blank">github.com/ImperiulLianelor</a></div>
<div><span style="display: inline-block; width: 110px; color: #9ece6a;">Phone:</span>     (+40) 0771114187</div>
    `
};

export const processCommand = (command) => {
    const originalCommand = command;
    const args = command.toLowerCase().split(' ');
    const cmd = args[0];

    if (cmd === 'sudo') {
        const actualCommand = originalCommand.split(' ').slice(1).join(' ');
        if (!actualCommand) return { type: 'response', content: 'Usage: sudo [command]' };
        const result = processCommand(actualCommand);
        result.content = `[sudo] password for ${USER_NAME}@portfolio: **********\nPermission granted.\n\n` + result.content;
        return result;
    }

    if (cmd === 'github') {
        return { type: 'api', command: 'github' };
    }

    if (cmd === 'repos') {
        return { type: 'api', command: 'repos' };
    }

    if (cmd === 'clear') {
        return { type: 'clear' };
    }

    if (cmd === 'theme') {
        const requestedTheme = args[1];
        if (!requestedTheme) {
            return {
                type: 'response',
                content: `Usage: theme [theme_name]\nAvailable themes: ${themeNames.join(', ')}`,
            };
        }
        const matchingTheme = themeNames.find((name) => name.toLowerCase() === requestedTheme);
        if (matchingTheme) {
            return { type: 'theme', themeName: matchingTheme, content: `Theme changed to ${matchingTheme}` };
        }
        return {
            type: 'response',
            content: `Theme '${requestedTheme}' not found. Available themes: ${themeNames.join(', ')}`,
        };
    }

    if (cmd === 'projects') {
        const flag = args[1];
        const projectName = args[2] || flag;

        if (flag === '--open') {
            if (!projectName || !projectData[projectName]) {
                return { type: 'response', content: `Error: Project '${projectName}' not found.` };
            }
            const project = projectData[projectName];
            const urlToOpen = project.live || project.url;
            return { type: 'open', url: urlToOpen, content: `Opening ${projectName}...` };
        }
        
        if (projectName && projectData[projectName]) {
            const project = projectData[projectName];
            return { type: 'api', command: 'project-details', payload: project };
        }
        if (projectName && !projectData[projectName]) {
            return { type: 'response', content: `Error: Project '${projectName}' not found.` };
        }

        let response = 'My Projects:\n';
        response += Object.keys(projectData).map(name => `  - ${name}`).join('\n');
        response += "\n\nType 'projects [project-name]' for more details.";
        return { type: 'response', content: response };
    }

    const response = commands[cmd];
    if (response) {
        return { type: 'response', content: response };
    }
    
    return { type: 'response', content: `command not found: ${cmd}. Type 'help' for a list of commands.` };
};


export const commandList = [...Object.keys(commands), 'projects', 'github', 'sudo', 'repos', 'work', 'education'];

export const commandHints = {
  projects: "Try `projects [name]` or `projects --open [name]`",
  theme: "Try `theme dracula` or `theme solarizedLight`",
  repos: "Lists your 5 most recently updated repositories.",
  clear: "Clears all text from the terminal screen.",
  github: "Fetches your latest GitHub stats.",
  sudo: "Try executing another command with elevated privileges.",
  work: "Displays my work experience.",
  education: "Displays my education and achievements.",
  default: "Type `help` to see a list of available commands.",
};