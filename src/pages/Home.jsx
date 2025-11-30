import "./Home.css";

export default function Home() {
  const latestPosts = [
    {
      date: "Nov 30, 2025",
      title: "Quant PMS funds are on the rise, as more HNIs choose data-driven strategies to beat benchmarks",
      excerpt:
        "In the past year alone, quant and factor-based funds have gone from being a novelty to a meaningful cohort in India’s PMS universe. According to PMS AIF World’s October 2025 newsletter, Read more...",
      link: "#  "
    },
    {
      date: "Nov 25, 2025",
      title: "Gold prices today in your city",
      excerpt:
        "Overall, since January, gold has given 25 per cent returns, year-on-year (YoY), this number is 40 per cent. Further, it has also returned 15 per cent CAGR since 2001, and beaten...",
      link: "#"
    },
    {
      date: "Apr 03, 2024",
      title:
        "The Focused Way of Investing: Our Four-Quadrant Strategy and FY24 Review",
      excerpt:
        "FY24 brought us a 42% gain in our Focused portfolio, outperforming Nifty. It's been a rollercoaster the past few months, but that is part of equity investing...",
      link: "#"
    },
    {
      date: "Mar 27, 2024",
      title: "A Small CAD for India, Yet Again",
      excerpt:
        "India’s Current Account Deficit remains stable at 10bn for Dec 2023. Well below long-term trend and much lower than 2017-18 levels...",
      link: "#"
    }
  ];

  return (
    <div className="home-container">
      <h1>Home</h1>

      <div className="top-card-row">
        <div className="home-card">
          <h3>Get started</h3>
          <p>Read our guide to get the most out of your dashboard.</p>
        </div>

        <div className="home-card">
          <h3>Community</h3>
          <p>Connect with other investors and share insights.</p>
        </div>

        <div className="home-card">
          <h3>Visit website</h3>
          <p>Discover our latest articles and updates.</p>
        </div>
      </div>

      <h2 className="latest-posts-title">Latest Posts</h2>

      <div className="posts-grid">
        {latestPosts.map((post, index) => (
          <div className="post-card" key={index}>
            <div className="post-date">{post.date}</div>
            <div className="post-title">{post.title}</div>
            <div className="post-excerpt">{post.excerpt}</div>
            <a href={post.link} className="post-link">
              Read full post
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
