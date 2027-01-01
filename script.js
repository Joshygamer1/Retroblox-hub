const friendsData = [
  { name: "Shedletsky", status: "ingame", game: "Sword Fights on the Heights" },
  { name: "Stickmasterluke", status: "ingame", game: "Natural Disaster Survival" },
  { name: "Asimo3089", status: "studio", game: "Roblox Studio" },
  { name: "Gusmanak", status: "online", game: "" },
  { name: "Merely", status: "online", game: "" },
  { name: "berezaa", status: "ingame", game: "Miner's Haven" },
  { name: "Dued1", status: "online", game: "" }
];

const continueGames = [
  { title: "Jailbreak", playing: "24.1K", rating: "91%", color: "#2C3E50" },
  { title: "Natural Disaster Survival", playing: "11.4K", rating: "93%", color: "#27AE60" },
  { title: "Work at a Pizza Place", playing: "15.8K", rating: "92%", color: "#C0392B" },
  { title: "Murder Mystery 2", playing: "19.2K", rating: "90%", color: "#8E44AD" },
  { title: "Phantom Forces", playing: "13.7K", rating: "94%", color: "#34495E" },
  { title: "Theme Park Tycoon 2", playing: "9.5K", rating: "95%", color: "#2980B9" }
];

const recommendedGames = [
  { title: "MeepCity", playing: "38.6K", rating: "88%", color: "#16A085" },
  { title: "Epic Minigames", playing: "7.2K", rating: "93%", color: "#D35400" },
  { title: "Super Bomb Survival", playing: "3.9K", rating: "95%", color: "#E67E22" },
  { title: "Speed Run 4", playing: "6.4K", rating: "89%", color: "#1ABC9C" },
  { title: "Lumber Tycoon 2", playing: "8.1K", rating: "91%", color: "#7F8C8D" },
  { title: "Deathrun", playing: "4.3K", rating: "92%", color: "#9B59B6" }
];

const feedPosts = [
  { user: "Asimo3089", text: "Working on a huge new Jailbreak update! Stay tuned!", time: "2 hours ago" },
  { user: "Stickmasterluke", text: "Just added two new maps to Natural Disaster Survival.", time: "Yesterday at 4:15 PM" }
];

// Render Friends
const friendsContainer = document.getElementById("friends-list");
friendsData.forEach(friend => {
  const div = document.createElement("div");
  div.className = "friend-item";
  div.title = friend.game ? `Playing ${friend.game}` : "Online";
  div.innerHTML = `
    <div class="friend-avatar-wrap">
      <div class="avatar-circle">${friend.name[0]}</div>
      <span class="status-dot status-${friend.status}"></span>
    </div>
    <div class="friend-name">${friend.name}</div>
  `;
  friendsContainer.appendChild(div);
});

// Render Game Cards
function renderGames(list, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  list.forEach(game => {
    const card = document.createElement("div");
    card.className = "game-card";
    card.innerHTML = `
      <div class="game-thumb" style="background-color: ${game.color};">${game.title}</div>
      <div class="game-info">
        <div class="game-title">${game.title}</div>
        <div class="game-meta">
          <span>👤 ${game.playing}</span>
          <span>👍 ${game.rating}</span>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

renderGames(continueGames, "continue-games");
renderGames(recommendedGames, "recommended-games");

// Render Feed
function renderFeed() {
  const feedList = document.getElementById("feed-list");
  feedList.innerHTML = "";
  feedPosts.forEach(post => {
    const li = document.createElement("li");
    li.className = "feed-item";
    li.innerHTML = `
      <div class="avatar-circle small">${post.user[0]}</div>
      <div class="feed-content">
        <div><strong>${post.user}</strong></div>
        <div>"${post.text}"</div>
        <div class="feed-time">${post.time}</div>
      </div>
    `;
    feedList.appendChild(li);
  });
}

renderFeed();

// Post to Feed
document.getElementById("feed-share-btn").addEventListener("click", () => {
  const input = document.getElementById("feed-input");
  const text = input.value.trim();
  if (!text) return;
  feedPosts.unshift({ user: "Builderman", text, time: "Just now" });
  input.value = "";
  renderFeed();
});

// Sidebar Toggle
document.getElementById("sidebar-toggle").addEventListener("click", () => {
  document.getElementById("left-sidebar").classList.toggle("collapsed");
});

// Filter Games via Top Search Bar
document.getElementById("search-input").addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase();
  renderGames(continueGames.filter(g => g.title.toLowerCase().includes(q)), "continue-games");
  renderGames(recommendedGames.filter(g => g.title.toLowerCase().includes(q)), "recommended-games");
});
