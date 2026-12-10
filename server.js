
const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });

    res.end(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>DevOps Cloud Platform</title>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #080e25;
    color: white;
}

header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 25px 8%;
    background: #101a38;
}

.logo {
    font-size: 25px;
    font-weight: bold;
    color: #45d9ff;
}

nav a {
    color: white;
    text-decoration: none;
    margin-left: 25px;
}

.hero {
    padding: 90px 8%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 40px;
    background: linear-gradient(120deg, #101a38, #222b67, #123c63);
}

.hero-content {
    max-width: 550px;
}

.hero h1 {
    font-size: 48px;
    margin-bottom: 20px;
    line-height: 1.2;
}

.hero h1 span {
    color: #45d9ff;
}

.hero p {
    color: #d0d9ed;
    line-height: 1.8;
    font-size: 17px;
}

.hero img {
    width: 43%;
    max-width: 480px;
    border-radius: 22px;
    box-shadow: 0 15px 45px #0008;
}

.button {
    display: inline-block;
    margin-top: 28px;
    padding: 14px 28px;
    background: #45d9ff;
    color: #081329;
    text-decoration: none;
    border-radius: 30px;
    font-weight: bold;
}

.section {
    padding: 65px 8%;
    text-align: center;
}

.section h2 {
    font-size: 32px;
    margin-bottom: 15px;
}

.section > p {
    color: #aebbd4;
    margin-bottom: 35px;
}

.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 25px;
}

.card {
    background: #151f40;
    padding: 30px;
    border-radius: 18px;
    border: 1px solid #29385f;
    transition: 0.3s;
}

.card:hover {
    transform: translateY(-10px);
    border-color: #45d9ff;
    box-shadow: 0 10px 30px #45d9ff22;
}

.card img {
    width: 75px;
    height: 75px;
    object-fit: contain;
    margin-bottom: 20px;
}

.card h3 {
    color: #45d9ff;
    margin-bottom: 12px;
}

.card p {
    color: #bdc9df;
    line-height: 1.6;
}

.banner {
    margin: 20px 8% 65px;
    padding: 45px;
    text-align: center;
    border-radius: 20px;
    background: linear-gradient(120deg, #7139cc, #087bb5);
}

.banner h2 {
    margin-bottom: 15px;
}

footer {
    padding: 25px;
    text-align: center;
    background: #101a38;
    color: #aebbd4;
}

@media (max-width: 700px) {
    header {
        flex-direction: column;
        gap: 18px;
    }

    nav a {
        margin: 0 8px;
    }

    .hero {
        flex-direction: column;
        text-align: center;
        padding: 60px 7%;
    }

    .hero h1 {
        font-size: 36px;
    }

    .hero img {
        width: 100%;
    }

    .banner {
        padding: 30px 15px;
    }
}
</style>
</head>

<body>

<header>
    <div class="logo">DevOps<span style="color:white">Cloud</span></div>
    <nav>
        <a href="#home">Home</a>
        <a href="#technologies">Technologies</a>
        <a href="#about">About</a>
    </nav>
</header>

<section class="hero" id="home">
    <div class="hero-content">
        <h1>Build. Deploy. <span>Automate.</span></h1>
        <p>
            Welcome to our DevOps Cloud Platform.
            Explore modern application deployment using
            Docker, GitHub, GitHub Actions and AWS.
        </p>
        <a href="#technologies" class="button">Explore Technologies</a>
    </div>

    <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900"
         alt="Digital technology and global network">
</section>

<section class="section" id="technologies">
    <h2>Our Technologies</h2>
    <p>Powerful tools used in our automated deployment project.</p>

    <div class="cards">

        <div class="card">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" alt="Docker">
            <h3>Docker</h3>
            <p>Package applications into portable containers for consistent deployment.</p>
        </div>

        <div class="card">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" alt="GitHub">
            <h3>GitHub</h3>
            <p>Manage source code, collaborate and track project changes.</p>
        </div>

        <div class="card">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg" alt="GitHub Actions">
            <h3>GitHub Actions</h3>
            <p>Automate building, testing and deployment workflows.</p>
        </div>

        <div class="card">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" alt="AWS">
            <h3>Amazon Web Services</h3>
            <p>Deploy and run applications using cloud infrastructure.</p>
        </div>

    </div>
</section>

<section class="banner" id="about">
    <h2>Welcome to the Future of Deployment</h2>
    <p>From source code to cloud deployment — automated with DevOps.</p>
</section>

<footer>
    © 2026 DevOps Cloud Platform | Built with Node.js
</footer>

</body>
</html>`);
});

server.listen(4000, () => {
    console.log('DevOps website running at http://localhost:4000');
});
