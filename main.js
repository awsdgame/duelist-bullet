 const canvas = document.getElementById("gameCanvas");
    const ctx = canvas.getContext("2d");

    const player = {
      x: 100,
      y: 200,
      width: 30,
      height: 80,
      color: "skyblue",
      hasShot: false,
    };

    const enemy = {
      x: 650,
      y: 200,
      width: 30,
      height: 80,
      color: "tomato",
      alive: true,
    };

    let gameStarted = false;
    let canShoot = false;
    let slowMo = false;
    let bullet = null;
    let bellTimeout;

    function drawRect(obj) {
      ctx.fillStyle = obj.color;
      ctx.fillRect(obj.x, obj.y, obj.width, obj.height);
    }

    function drawBullet() {
      if (bullet) {
        ctx.fillStyle = "yellow";
        ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
      }
    }

    function startGame() {
      gameStarted = true;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawScene();
      document.getElementById("info").textContent = "Wait for the bell...";
      const delay = Math.random() * 3000 + 2000;
      bellTimeout = setTimeout(() => {
        document.getElementById("info").textContent = "DING! SHOOT!";
        canShoot = true;
        slowMo = true;
      }, delay);
    }

    function shoot() {
      if (!gameStarted || player.hasShot) return;
      player.hasShot = true;

      if (!canShoot) {
        document.getElementById("info").textContent = "Too early! You lose.";
        slowMo = false;
        return;
      }

      bullet = {
        x: player.x + player.width,
        y: player.y + player.height / 2 - 2,
        width: 10,
        height: 4,
        speed: 6,
      };
    }

    function update() {
      if (bullet) {
        bullet.x += slowMo ? bullet.speed * 0.3 : bullet.speed;
        if (bullet.x + bullet.width >= enemy.x && bullet.x < enemy.x + enemy.width) {
          enemy.alive = false;
          document.getElementById("info").textContent = "Hit! You win!";
          slowMo = false;
        }
      }
    }

    function drawScene() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawRect(player);
      if (enemy.alive) drawRect(enemy);
      drawBullet();
    }

    function gameLoop() {
      update();
      drawScene();
      requestAnimationFrame(gameLoop);
    }

    canvas.addEventListener("click", shoot);
    window.addEventListener("keydown", (e) => {
      if (e.key === "r") location.reload();
    });

    startGame();
    gameLoop();