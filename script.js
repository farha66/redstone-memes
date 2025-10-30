<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Trending Memes</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="container">
    <aside class="sidebar">
      <ul>
        <li><a href="index.html">Home</a></li>
        <li><a href="trending.html" class="active">Trending</a></li>
        <li><a href="https://redstone.finance/" target="_blank">About RedStone</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
    </aside>
    <main class="content">
      <h1>🔥 Trending Memes</h1>
      <p>Here you’ll find the hottest and most viral memes right now!</p>
    </main>
  </div>
</body>
</html>
<script>
  const links = document.querySelectorAll(".sidebar ul li a");

  links.forEach(link => {
    link.addEventListener("click", () => {
      links.forEach(l => l.classList.remove("active"));
      link.classList.add("active");

      // Small click scale animation
      link.style.transform = "scale(1.1)";
      setTimeout(() => {
        link.style.transform = "scale(1.05)";
      }, 150);
    });
  });
</script>
