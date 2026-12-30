export const profile = {
  name: 'Ayman Shaikh',
  email: 'aymanshaikh1111@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ayman-shaikh-a18711178',
  resume: './Ayman_Shaikh_Resume.pdf',
}

export const projects = [
  {
    name: 'API tester for VS Code',
    summary:
      'A VS Code extension for testing APIs without leaving the editor. It has editors for the body, auth and query parameters, and it saves requests to Google Drive.',
    stack: ['TypeScript', 'React', 'VS Code API', 'Google Drive API'],
    where: 'Side project',
  },
  {
    name: 'Mobile apps with on-device AI',
    summary:
      'iOS and Android apps for an AI product. On iOS the model runs natively on the phone, on a live camera feed or a recorded video.',
    stack: ['Swift', 'Core ML', 'Vision', 'Android'],
    where: 'Lincode Labs',
  },
  {
    name: 'E-commerce progressive web app',
    summary: 'An online store with a product catalog, cart and order flows.',
    stack: ['React', 'Node.js', 'MongoDB'],
    where: 'Estrenar Media',
  },
]

export const experience = [
  {
    role: 'Full Stack Engineer',
    org: 'Lincode Labs',
    dates: 'Aug 2024 to present',
    place: 'Bengaluru, India (remote)',
    points: [
      'Own the frontend architecture, packaging and releases of an Electron desktop app, and am moving it from vanilla JavaScript to Vue one module at a time.',
      'Built its live Operator Panel, supporting cycle targets of 6\u00a0s for 4 positions and 8.5\u00a0s for 14 positions in a customer deployment.',
      'Developed the Deployment Manager, Calibration, Configuration and Reports modules on REST APIs.',
      'Built the iOS and Android apps, and contributed to the Python training pipeline for YOLO models.',
    ],
  },
  {
    role: 'Full Stack Developer',
    org: 'Estrenar Media',
    dates: 'Jan 2023 to Aug 2024',
    place: 'Aurangabad, India (onsite)',
    points: [
      'Built an e-commerce progressive web app, a CRM and a learning management system.',
      'Delivered responsive client websites with React, Tailwind CSS and Bootstrap, from requirements to deployment.',
    ],
  },
]

export const skills = [
  { group: 'Languages', items: 'JavaScript (ES6+), TypeScript, Python, Swift, SQL, HTML5, CSS3' },
  { group: 'Frontend', items: 'Vue 3, Pinia, React, Redux, Electron, Tailwind CSS, Material UI, Bootstrap, PWA' },
  { group: 'Backend', items: 'Node.js, Express, Flask, FastAPI, REST APIs, JWT authentication, MongoDB, Redis' },
  { group: 'Mobile and AR', items: 'SwiftUI, UIKit, ARKit, RealityKit, LiDAR, Core ML, Vision, AVFoundation, Android' },
  { group: 'AI and ML', items: 'YOLO object detection, model training pipelines, dataset preparation, OpenCV' },
  { group: 'Tools', items: 'Jest, Vitest, XCTest, Git, GitHub, Postman, Docker, CI/CD, Linux, Claude Code, Codex' },
]
