function shortenUrl() {
  const longUrl = document.getElementById('longUrl').value.trim();
  const errorMsg = document.getElementById('errorMsg');
  const shortUrlContainer = document.getElementById('shortUrlContainer');
  const shortUrlInput = document.getElementById('shortUrl');

  errorMsg.textContent = "";
  shortUrlContainer.classList.add("hidden");

  // Simple URL validation
  try {
    new URL(longUrl);
  } catch {
    errorMsg.textContent = "Please enter a valid URL starting with http:// or https://";
    return;
  }

  // Generate mock short URL
  const uniqueId = Math.random().toString(36).substr(2, 6);
  const shortUrl = `https://sho.rt/${uniqueId}`;

  shortUrlInput.value = shortUrl;
  shortUrlContainer.classList.remove("hidden");
}

function copyShortUrl() {
  const shortUrlInput = document.getElementById('shortUrl');
  shortUrlInput.select();
  shortUrlInput.setSelectionRange(0, 99999); // For mobile
  document.execCommand('copy');

  // Optional user feedback
  alert('Short URL copied to clipboard!');
}
