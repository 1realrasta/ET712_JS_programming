import SportCard from "../components/SportCard";

function Home() {
  return (
    <main>
      <section className="hero">
        <h1>NO LIMIT ATHLETICS</h1>
        <h2>ONE COMMUNITY. EVERY SPORT.</h2>
        <p>
          Equipment built to support adaptive athletes
          across every sport.
        </p>
      </section>

      <section className="sports">
        <h2>EXPLORE THE MOVEMENT</h2>
        <p>Find equipment for your sport.</p>

        <div className="sports-grid">
          <SportCard
            title="WHEELCHAIR BASKETBALL"
            description="Equipment built for the court."
            image="https://placehold.co/600x400/171e19/39e75f?text=Wheelchair+Basketball"
            link="/basketball"
          />

          <SportCard
            title="WHEELCHAIR TENNIS"
            description="Gear designed for the game."
            image="https://placehold.co/600x400/171e19/39e75f?text=Wheelchair+Tennis"
            link="/tennis"
          />

          <SportCard
            title="WHEELCHAIR SOFTBALL"
            description="Get equipped for the diamond."
            image="https://placehold.co/600x400/171e19/39e75f?text=Wheelchair+Softball"
            link="/softball"
          />

          <SportCard
            title="WHEELCHAIR RACING"
            description="Built for speed and performance."
            image="https://placehold.co/600x400/171e19/39e75f?text=Wheelchair+Racing"
            link="/racing"
          />

          <SportCard
            title="SITTING VOLLEYBALL"
            description="Equipment for every point."
            image="https://placehold.co/600x400/171e19/39e75f?text=Sitting+Volleyball"
            link="/volleyball"
          />

          <SportCard
            title="ADAPTIVE FITNESS"
            description="Train stronger. Go further."
            image="https://placehold.co/600x400/171e19/39e75f?text=Adaptive+Fitness"
            link="/fitness"
          />
        </div>
      </section>
    </main>
  );
}

export default Home;