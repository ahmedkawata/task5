document.getElementById('box1').style.cssText = `
            width: 80%;
            padding: 20px;
            margin: 10px auto;
            border: 2px solid blue;
            background-color: lightgreen;
            text-align: center;
        `;

document.getElementById('box2').style.cssText = `
            width: 80%;
            padding: 20px;
            margin: 10px auto;
            border: 2px solid blue;
            background-color: lightblue;
            text-align: center;
        `;

document.getElementById('box3').style.cssText = `
            width: 80%;
            padding: 20px;
            margin: 10px auto;
            border: 2px solid blue;
            background-color: lightblue;
            text-align: center;
        `;

document.getElementById('box1').classList.add('box-style');
document.getElementById('box2').classList.add('box-style');
document.getElementById('box3').classList.add('box-style');

let style = document.createElement('style');
style.innerHTML = `
            .box-style {
                width: 80%;
                padding: 20px;
                margin: 10px auto;
                border: 2px solid blue;
                text-align: center;
            }
        `;
document.head.appendChild(style);