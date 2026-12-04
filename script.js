* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background: radial-gradient(
        circle,
        #17132c,
        #050509
    );

    color: white;
    font-family: Arial, sans-serif;

    min-height: 100vh;

    display: flex;
    justify-content: center;
    align-items: center;

    overflow-x: hidden;
}

.container {
    text-align: center;
    width: 100%;
    padding: 20px;
}

h1 {
    font-size: 28px;
    margin-bottom: 10px;

    background: linear-gradient(
        90deg,
        #ff00cc,
        #00eaff,
        #ffff00
    );

    -webkit-background-clip: text;
    color: transparent;
}

p {
    color: #aaa;
    margin-bottom: 20px;
}

canvas {
    width: min(90vw, 500px);
    height: auto;

    border-radius: 15px;

    box-shadow:
        0 0 30px #ff00cc55,
        0 0 60px #00eaff33;
}

input {
    display: none;
}

button {
    margin-top: 25px;

    padding: 14px 25px;

    border: none;
    border-radius: 30px;

    background: linear-gradient(
        90deg,
        #ff00cc,
        #3333ff
    );

    color: white;
    font-size: 15px;

    cursor: pointer;

    box-shadow: 0 0 20px #ff00cc66;
}

button:hover {
    transform: scale(1.05);
}
