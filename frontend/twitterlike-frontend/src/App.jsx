import { useAuth0 } from "@auth0/auth0-react";
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const {
    loginWithRedirect,
    logout,
    isAuthenticated,
    user,
    getAccessTokenSilently,
    isLoading
  } = useAuth0();

  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState("");

  const fetchPosts = async () => {
    const res = await fetch("http://localhost:8080/api/stream");
    const data = await res.json();
    setPosts(data);
  };

  const createPost = async () => {
    if (!content.trim()) return;

    const token = await getAccessTokenSilently();

    await fetch("http://localhost:8080/api/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        content,
        authorName: user?.name || user?.email
      })
    });

    setContent("");
    fetchPosts();
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  if (isLoading) {
    return <div className="loading">Loading TwitterLike...</div>;
  }

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">
          <span className="logo">🚀</span>
          <span>TwitterLike</span>
        </div>

        {!isAuthenticated ? (
          <button className="primary-button" onClick={() => loginWithRedirect()}>
            Login
          </button>
        ) : (
          <button
            className="secondary-button"
            onClick={() =>
              logout({ logoutParams: { returnTo: window.location.origin } })
            }
          >
            Logout
          </button>
        )}
      </header>

      <main className="layout">
        <section className="profile-card">
          {isAuthenticated ? (
            <>
              <div className="avatar">
                {user?.picture ? (
                  <img src={user.picture} alt="User avatar" />
                ) : (
                  <span>{user?.email?.charAt(0).toUpperCase()}</span>
                )}
              </div>
              <h2>{user?.name || "Authenticated User"}</h2>
              <p>{user?.email}</p>
              <span className="badge">Authenticated with Auth0</span>
            </>
          ) : (
            <>
              <h2>Welcome 👋</h2>
              <p>Login to create posts. Everyone can read the public feed.</p>
              <button className="primary-button full" onClick={() => loginWithRedirect()}>
                Get Started
              </button>
            </>
          )}
        </section>

        <section className="feed-card">
          <div className="feed-header">
            <h1>Public Stream</h1>
            <p>Share short posts with a maximum of 140 characters.</p>
          </div>

          {isAuthenticated && (
            <div className="composer">
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                maxLength={140}
                placeholder="What is happening?"
              />

              <div className="composer-footer">
                <span className={content.length >= 130 ? "danger" : ""}>
                  {content.length}/140
                </span>
                <button className="primary-button" onClick={createPost}>
                  Post
                </button>
              </div>
            </div>
          )}

          <div className="posts">
            {posts.length === 0 ? (
              <div className="empty-state">
                <h3>No posts yet</h3>
                <p>Be the first one to post something.</p>
              </div>
            ) : (
              posts.map((post) => (
                <article className="post" key={post.id}>
                  <div className="post-avatar">
                    {post.authorName?.charAt(0).toUpperCase()}
                  </div>

                  <div className="post-content">
                    <div className="post-top">
                      <strong>{post.authorName}</strong>
                      <span>{new Date(post.createdAt).toLocaleString()}</span>
                    </div>

                    <p>{post.content}</p>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;