  const images = [
    "https://picsum.photos/id/1018/800/500",
    "https://picsum.photos/id/1015/800/500",
    "https://picsum.photos/id/1016/800/500",
    "https://picsum.photos/id/1020/800/500",
    "https://picsum.photos/id/1024/800/500"
  ];

  const icons = ["🚶", "💧", "⚙️", "🌿", "🔥"];

  let index = 0;

  const main = document.getElementById("mainImg");
  const left = document.getElementById("leftImg");
  const right1 = document.getElementById("rightImg1");
  const right2 = document.getElementById("rightImg2");

  const leftIcon = document.getElementById("leftIcon");
  const mainIcon = document.getElementById("mainIcon");
  const rightIcon1 = document.getElementById("rightIcon1");
  const rightIcon2 = document.getElementById("rightIcon2");

  function update() {
    main.src = images[index];
    left.src = images[(index - 1 + images.length) % images.length];
    right1.src = images[(index + 1) % images.length];
    right2.src = images[(index + 2) % images.length];

    mainIcon.textContent = icons[index];
    leftIcon.textContent = icons[(index - 1 + icons.length) % icons.length];
    rightIcon1.textContent = icons[(index + 1) % icons.length];
    rightIcon2.textContent = icons[(index + 2) % icons.length];
  }

  function next() {
    index = (index + 1) % images.length;
    update();
  }

  function prev() {
    index = (index - 1 + images.length) % images.length;
    update();
  }

  update();