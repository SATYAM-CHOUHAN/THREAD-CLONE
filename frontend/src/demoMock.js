// Frontend-only demo mock API. Lives ONLY on the frontend-demo branch.
// The main branch (full MERN app) is untouched, so the real backend can
// still be deployed later with MongoDB + Cloudinary env vars.
const demoUser = {
  _id: "demo-satyam",
  name: "Satyam Chouhan",
  username: "satyym.core",
  email: "demo@example.com",
  profilePic: "",
  bio: "Frontend demo mode — full MERN version coming soon",
  followers: ["demo-aarav", "demo-meera"],
  following: ["demo-aarav", "demo-meera", "demo-kabir"],
};
const users = {
  "demo-satyam": demoUser,
  "demo-aarav": { _id: "demo-aarav", name: "Aarav Sharma", username: "aarav.builds", profilePic: "", bio: "Building in public", followers: [], following: [] },
  "demo-meera": { _id: "demo-meera", name: "Meera Kapoor", username: "meera.designs", profilePic: "", bio: "UI designer, Delhi", followers: [], following: [] },
  "demo-kabir": { _id: "demo-kabir", name: "Kabir Singh", username: "kabir.codes", profilePic: "", bio: "Java + React", followers: [], following: [] },
};
const now = Date.now();
const posts = [
  { _id: "p1", postedBy: "demo-meera", text: "Good UI is invisible. Great UI feels like magic ✨", img: "", likes: ["demo-satyam", "demo-aarav"], replies: [], createdAt: new Date(now - 36e5).toISOString() },
  { _id: "p2", postedBy: "demo-aarav", text: "Shipped my first full-stack project today. MERN + Socket.io real-time chat 🚀", img: "", likes: ["demo-meera"], replies: [{ userId: "demo-satyam", text: "Congrats bro!", userProfilePic: "", username: "satyym.core" }], createdAt: new Date(now - 72e5).toISOString() },
  { _id: "p3", postedBy: "demo-satyam", text: "This is a frontend-only demo of my Threads clone. The full MERN version with real login, posts and chat is on the main branch 🧵", img: "", likes: ["demo-aarav", "demo-meera", "demo-kabir"], replies: [], createdAt: new Date(now - 108e5).toISOString() },
  { _id: "p4", postedBy: "demo-kabir", text: "Spring Boot in the morning, React at night. Balance ⚖️", img: "", likes: [], replies: [], createdAt: new Date(now - 144e5).toISOString() },
];

if (!localStorage.getItem("user-threads")) {
  localStorage.setItem("user-threads", JSON.stringify(demoUser));
}

const json = (data) =>
  Promise.resolve(new Response(JSON.stringify(data), { status: 200, headers: { "Content-Type": "application/json" } }));

const realFetch = window.fetch.bind(window);
window.fetch = (input, init) => {
  const url = typeof input === "string" ? input : input.url;
  if (!url.includes("/api/")) return realFetch(input, init);
  const path = url.split("/api/")[1] || "";
  if (path.startsWith("posts/feed")) return json(posts);
  if (path.startsWith("users/suggested")) return json([users["demo-aarav"], users["demo-meera"], users["demo-kabir"]]);
  if (path.startsWith("users/profile/")) {
    const key = decodeURIComponent(path.replace("users/profile/", ""));
    const found = users[key] || Object.values(users).find((u) => u.username === key);
    return json(found || { error: "User not found" });
  }
  if (path.startsWith("posts/user/")) {
    const username = decodeURIComponent(path.replace("posts/user/", ""));
    const author = Object.values(users).find((u) => u.username === username);
    return json(author ? posts.filter((p) => p.postedBy === author._id) : []);
  }
  if (path.startsWith("messages/conversations")) return json([]);
  if (path.startsWith("users/login") || path.startsWith("users/signup")) return json(demoUser);
  // likes, replies, follow, create post, etc: pretend success in demo mode
  return json({ message: "Demo mode: action simulated, nothing saved" });
};
