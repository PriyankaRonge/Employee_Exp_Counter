import { useState } from "react";

function App() {
  const [experience, setExperience] = useState(10);

  return (
    <div>
      <h1>Employee Profile</h1>

      <p>Name: Priyanka</p>
      <p>Role: Java Backend Developer</p>

      <h2>Experience: {experience} years</h2>

      <div class="d-grid gap-2 col-6 mx-auto">
        <button class="btn btn-primary" type="button" onClick={() => setExperience(experience + 1)}> + </button>
        <button class="btn btn-primary" type="button" onClick={() => setExperience(experience - 1)}> - </button>
</div>

    </div>
  );
}

export default App;