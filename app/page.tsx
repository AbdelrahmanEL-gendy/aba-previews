// The root lists nothing on purpose: each preview is shared privately by its own link.
export default function Home() {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", fontFamily: "system-ui, sans-serif", color: "#1b1b1b" }}>
      <p>Website design previews by Growna. Please use the link you were sent.</p>
    </main>
  );
}
