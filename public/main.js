var clickCount = 0;

function moveQuestionnaire() {
    var questionnaire = document.getElementById("questionnaire");
    var btnOui = document.getElementById("btnOui");

    clickCount++;

    var x = Math.floor(Math.random() * (window.innerWidth - questionnaire.offsetWidth));
    var y = Math.floor(Math.random() * (window.innerHeight - questionnaire.offsetHeight));

    questionnaire.style.left = x + 'px';
    questionnaire.style.top = y + 'px';

    if (clickCount >= 4) {
        btnOui.innerText = "non";
        btnOui.onclick = correctAnswer;
    }

    document.getElementById("btnOui").onclick = function() {
        var image = document.getElementById("image");

        image.style.display = 'block';
        setTimeout(function() {
            image.style.opacity = 1;
        }, 10);

        setTimeout(function() {
            image.style.opacity = 0;
            setTimeout(function() {
                image.style.display = 'none';
            }, 1000);
        }, 2000);
    };
}

function correctAnswer() {
    var questionnaire = document.getElementById("questionnaire");
    var rainContainer = document.getElementById("rainContainer");
    var heartContainer = document.getElementById("heartContainer");
    var imageContainer = document.getElementById("imageContainer");

    questionnaire.style.display = 'none';

    for (let i = 0; i < 20; i++) {
        var successMessage = document.createElement('div');
        successMessage.classList.add('success');
        successMessage.innerText = "+1000000 aura";
        successMessage.style.left = Math.random() * window.innerWidth + 'px';
        successMessage.style.animationDuration = (Math.random() * 3 + 2) + 's';
        rainContainer.appendChild(successMessage);
    }

    for (let i = 0; i < 20; i++) {
        var heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerText = "allo selem";
        heart.style.left = Math.random() * window.innerWidth + 'px';
        heart.style.animationDuration = (Math.random() * 5 + 2) + 's';
        heartContainer.appendChild(heart);
    }

    var images = [
        'image/pas_vnr.png',
        'image/stonk.png'
    ];

    for (let i = 0; i < images.length; i++) {
        for (let j = 0; j < 20; j++) {
            var image = document.createElement('img');
            image.classList.add('floating-image');
            image.src = images[i];
            image.style.left = Math.random() * window.innerWidth + 'px';
            image.style.animationDuration = (Math.random() * 5 + 3) + 's';
            imageContainer.appendChild(image);
        }
    }
}
