export default function About() {
  return (
    <section className="card prose">
      <h1>About Mawaqeet</h1>
      <p>
        <strong>The problem:</strong> university students in Saudi Arabia plan their study around five
        daily prayers whose times change every day. General to-do apps don't know about prayer times, so
        students guess how much free time they really have and end up with unrealistic plans.
      </p>
      <p>
        <strong>Who it's for:</strong> KAU students (and anyone in Saudi Arabia) who want to fit study
        sessions into the real gaps in their day.
      </p>
      <h2>How it works</h2>
      <ul>
        <li>You sign up or log in through the DummyJSON authentication service.</li>
        <li>The dashboard and planner are protected pages: guests are sent to the login page.</li>
        <li>Prayer times come live from the Aladhan API (Umm Al-Qura method) for the city you choose.</li>
        <li>Mawaqeet works out the free study windows between prayers and compares them with the study time your tasks need.</li>
        <li>Your tasks are saved in your browser, separately for each account.</li>
      </ul>
      <h2>Built with</h2>
      <p>React 18, React Router 6, Vite, plain CSS, deployed on GitHub Pages.</p>
      <p className="muted">CPIT-405 Internet Applications · Abdulrahman Osama Abu Alwah · 2338111</p>
    </section>
  );
}
