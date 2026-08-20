import { Dock, Navbar, Welcome } from "@components";

const App = () => {
  return (
    <main className="">
      {/* Navbar */}
      <Navbar />
      <Welcome />
      <Dock />
    </main>
  );
};

export default App;
