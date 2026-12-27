import Image from "next/image";
import Link from "next/link";

const petitionUrl = "https://www.change.org/SuspendMaconFlock";

export default function FlockFeature() {
  return (
    <section className="mag-flock-feature" aria-labelledby="flock-feature-title">
      <div className="shell mag-flock-grid">
        <div className="mag-flock-copy">
          <p className="mag-band-label">Ongoing investigation</p>
          <h2 id="flock-feature-title">
            FLOCK
            <br />
            <em>WATCH</em>
          </h2>
          <p>
            Follow our reporting on automated license plate readers, public
            contracts, search audits, policy failures, and the people pushing
            for accountability.
          </p>
          <div className="mag-flock-actions">
            <Link className="mag-button mag-button-light" href="/flock-watch">
              Explore FLOCK Watch <span aria-hidden="true">→</span>
            </Link>
            <Link href="/records">Read the source records</Link>
          </div>
        </div>
        <div className="mag-flock-visual" aria-hidden="true">
          <Image
            src="/uploads/pexels-charles-criscuolo-36156612.jpg"
            alt=""
            fill
            sizes="(max-width: 900px) 100vw, 45vw"
            unoptimized
          />
          <span>
            Surveillance
            <br />
            under scrutiny
          </span>
        </div>
      </div>

      <div className="mag-petition-strip">
        <div className="shell mag-petition-inner">
          <div>
            <p className="mag-band-label">Community action · Suspend Flock</p>
            <p className="mag-petition-copy">
              Demand an immediate suspension of Flock cameras in Macon-Bibb.
            </p>
          </div>
          <a
            className="mag-button mag-button-light"
            href={petitionUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Sign the petition <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
