document.addEventListener("DOMContentLoaded", async () => {
  if (!document.getElementById("pca-menu")) {
    const wrap = document.createElement("div");
    wrap.innerHTML = `
      <button class="pca-menu-button" id="pca-menu-button" type="button" aria-label="Open menu">
        <span></span><span></span><span></span>
      </button>
      <div class="pca-menu-overlay" id="pca-menu-overlay"></div>
      <aside class="pca-menu" id="pca-menu">
        <div>
          <p class="pca-menu-brand">TWM</p>
          <p class="pca-menu-sub">THE WE METHOD</p>
          <div class="pca-menu-diamond"></div>
          <p class="pca-menu-label">PRIVATE ACCESS</p>
          <nav>
            <a href="private-access.html">Private Client Access</a>
            <a href="owners-suite.html">Owner’s Suite</a>
            <a href="private-services.html">Private Services</a>
            <a href="archives.html">Archives</a>
            <a href="founder-library.html">Founder Library</a>
            <a href="assessment.html">Assessment</a>
          </nav>
          <div class="pca-menu-diamond"></div>
          <p class="pca-menu-label">YOUR BUSINESS</p>
          <nav>
<a href="private-implementation.html">Implementation Services</a>
<a href="private-operation-insight.html">Operation Insight</a>
<a href="private-implementation-insight.html">Implementation Services &amp; Operation Insight</a>
            <a href="private-fleet-solution.html">Fleet Solution</a>
                <a href="private-twm-club.html">TWM Club</a>
            <a href="my-cart.html">My Cart</a>
          </nav>
        </div>
         <a class="pca-menu-owner" id="return-owner" href="principal-desk.html" hidden>RETURN TO OWNER DESK</a>
        <a class="pca-menu-logout" href="index.html" id="menu-signout">LOG OUT</a>
      </aside>
      <div class="pca-logout-overlay" id="logout-overlay">
        <div class="pca-logout-card">
          <h2>Leave Private Access?</h2>
          <p>Are you sure you want to sign out of your private client account?</p>
          <div class="pca-logout-actions">
            <button class="pca-logout-back" id="logout-back" type="button">BACK</button>
            <button class="pca-logout-confirm" id="logout-confirm" type="button">LOG OUT</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
  }

  const page = (window.location.pathname.split("/").pop() || "").toLowerCase();
  const isProfile = page === "profile.html" || page === "edit-profile.html";
  const isLibrary = page === "founder-library.html" || page === "founder-library-detail.html";
  const isOwnerPage = page === "owners-suite.html" || page === "owner-suite.html";
  const isAssessment = page === "assessment.html" || page === "assessment-result.html";

  document.querySelectorAll("#pca-menu nav a").forEach((link) => {
    const href = (link.getAttribute("href") || "").toLowerCase();
    if (isProfile) return;
    if (isOwnerPage && href === "owners-suite.html") {
      link.classList.add("is-active");
      return;
    }
    if (isLibrary && href === "founder-library.html") {
      link.classList.add("is-active");
      return;
    }
    if (isAssessment && href === "assessment.html") {
      link.classList.add("is-active");
      return;
    }
    if (href && href === page) {
      link.classList.add("is-active");
    }
  });

  const openLogout = (event) => {
    event.preventDefault();
    document.body.classList.add("logout-open");
    document.body.classList.remove("menu-open");
  };

  document.getElementById("pca-menu-button")?.addEventListener("click", () => {
    document.body.classList.toggle("menu-open");
  });
  document.getElementById("pca-menu-overlay")?.addEventListener("click", () => {
    document.body.classList.remove("menu-open");
  });
  document.getElementById("menu-signout")?.addEventListener("click", openLogout);
  document.getElementById("signout-button")?.addEventListener("click", openLogout);
  document.getElementById("logout-back")?.addEventListener("click", () => {
    document.body.classList.remove("logout-open");
  });
  document.getElementById("logout-overlay")?.addEventListener("click", (event) => {
    if (event.target.id === "logout-overlay") {
      document.body.classList.remove("logout-open");
    }
  });
  document.getElementById("logout-confirm")?.addEventListener("click", async () => {
    if (window.supabaseClient) await window.supabaseClient.auth.signOut();
    window.location.href = "index.html";
      const ownerEmail = "annickmasson85@gmail.com";
  const returnOwner = document.getElementById("return-owner");
  const supabase = window.supabaseClient;
  if (returnOwner && supabase) {
    const sessionRes = await supabase.auth.getSession();
    const session = sessionRes.data && sessionRes.data.session;
    if (session) {
      const userRes = await supabase.auth.getUser();
      const user = (userRes.data && userRes.data.user) || session.user || {};
      const meta = user.user_metadata || {};
      const email = String(user.email || "").toLowerCase();
      if (meta.role === "owner" || email === ownerEmail) returnOwner.hidden = false;
    }
  }
  });
});